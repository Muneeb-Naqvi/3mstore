import { connectDB } from '@/lib/mongodb';
import Product from '@/models/Product';
import { dummyProducts } from '@/utils/dummyProducts';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Try to connect to MongoDB
    const conn = await connectDB();
    
    if (conn) {
      // Database connected, count from MongoDB
      const total = await Product.countDocuments({ isActive: true });
      const response = NextResponse.json({
        success: true,
        count: total,
      });
      // Add caching headers for better performance
      response.headers.set('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
      return response;
    } else {
      // No database, use dummy data
      throw new Error('No database connection');
    }
  } catch (dbError) {
    // Use dummy data fallback
    console.log('[v0] Using dummy data fallback for count');
    const response = NextResponse.json({
      success: true,
      count: dummyProducts.length,
    });
    // Add caching headers for better performance
    response.headers.set('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    return response;
  }
}
