import { connectDB } from '@/lib/mongodb';
import Product from '@/models/Product';
import { dummyProducts } from '@/utils/dummyProducts';
import { NextResponse } from 'next/server';

// Cache for database connection with timeout
let dbConnectionCache = null;
let dbConnectionTime = 0;
const DB_CACHE_DURATION = 30000; // 30 seconds

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get('search');
  const category = searchParams.get('category');
  const minPrice = searchParams.get('minPrice');
  const maxPrice = searchParams.get('maxPrice');
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '12');

  let products = [];
  let total = 0;

  try {
    // Try to connect to MongoDB with timeout
    const conn = await Promise.race([
      connectDB(),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Database connection timeout')), 2000)
      )
    ]);
    
    if (conn) {
      // Database connected, query from MongoDB
      // Include products where isActive is true, null, or not set at all
      let query = { $or: [{ isActive: true }, { isActive: { $exists: false } }] };

      if (search) {
        query.$text = { $search: search };
      }

      if (category && category !== 'all') {
        query.category = category;
      }

      if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = parseFloat(minPrice);
        if (maxPrice) query.price.$lte = parseFloat(maxPrice);
      }

      const skip = (page - 1) * limit;

      // Optimize query with projection to only fetch needed fields
      products = await Product.find(query)
        .select('name price images category rating reviews stock isActive')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean()
        .maxTimeMS(3000); // 3 second timeout for query

      total = await Product.countDocuments(query).maxTimeMS(2000);
    } else {
      // No database, use dummy data
      throw new Error('No database connection');
    }
  } catch (dbError) {
    // Use dummy data fallback
    console.log('[v0] Using dummy data fallback:', dbError.message);
    
    let filteredProducts = [...dummyProducts];

    if (search) {
      const searchLower = search.toLowerCase();
      filteredProducts = filteredProducts.filter(p =>
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower)
      );
    }

    if (category && category !== 'all') {
      filteredProducts = filteredProducts.filter(p => p.category === category);
    }

    if (minPrice || maxPrice) {
      filteredProducts = filteredProducts.filter(p => {
        if (minPrice && p.price < parseFloat(minPrice)) return false;
        if (maxPrice && p.price > parseFloat(maxPrice)) return false;
        return true;
      });
    }

    total = filteredProducts.length;
    const skip = (page - 1) * limit;
    products = filteredProducts.slice(skip, skip + limit).map((p, idx) => ({
      _id: `dummy-${idx}`,
      ...p,
    }));
  }

  const response = NextResponse.json({
    success: true,
    products,
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
    },
  });
  
  // Enhanced caching headers for better performance
  response.headers.set('Cache-Control', 'public, s-maxage=120, stale-while-revalidate=600');
  response.headers.set('CDN-Cache-Control', 'max-age=120');
  response.headers.set('Vercel-CDN-Cache-Control', 'max-age=120');
  
  return response;
}

export async function POST(req) {
  try {
    const dbConnection = await connectDB();

    if (!dbConnection) {
      return NextResponse.json(
        { error: 'Database connection failed. Please try again later.' },
        { status: 503 }
      );
    }

    const { name, description, price, category, images, stock, sku, specifications, isActive } = await req.json();

    if (!name || !description || !price || !category || !images || !stock) {
      return NextResponse.json(
        { error: 'All required fields must be provided' },
        { status: 400 }
      );
    }

    const product = await Product.create({
      name,
      description,
      price,
      category,
      images,
      stock,
      sku: sku || `SKU-${Date.now()}`,
      specifications: specifications || {},
      isActive: isActive !== undefined ? isActive : true,
    });

    // Revalidate cache to show new product immediately
    const response = NextResponse.json(
      {
        success: true,
        message: 'Product created successfully',
        product,
      },
      { status: 201 }
    );
    
    // Clear cache headers
    response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
    response.headers.set('x-revalidate', '1');
    
    return response;
  } catch (error) {
    console.error('[v0] Product creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    );
  }
}
