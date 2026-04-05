import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Deal from '@/models/Deal';

// GET all deals
export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const active = searchParams.get('active');
    const limit = parseInt(searchParams.get('limit')) || 50;
    const page = parseInt(searchParams.get('page')) || 1;
    const skip = (page - 1) * limit;

    let query = {};

    // If active=true, only return currently active deals
    if (active === 'true') {
      const now = new Date();
      query = {
        isActive: true,
        startDate: { $lte: now },
        endDate: { $gte: now },
      };
    }

    const deals = await Deal.find(query)
      .sort({ priority: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Deal.countDocuments(query);

    return NextResponse.json({
      deals,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching deals:', error);
    return NextResponse.json(
      { error: 'Failed to fetch deals' },
      { status: 500 }
    );
  }
}

// POST create new deal
export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    // Validate required fields
    const requiredFields = ['title', 'description', 'discountPercentage', 'originalPrice', 'salePrice', 'productName', 'image', 'startDate', 'endDate'];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `${field} is required` },
          { status: 400 }
        );
      }
    }

    // Validate dates
    const startDate = new Date(body.startDate);
    const endDate = new Date(body.endDate);

    if (endDate <= startDate) {
      return NextResponse.json(
        { error: 'End date must be after start date' },
        { status: 400 }
      );
    }

    // Validate prices
    if (body.salePrice >= body.originalPrice) {
      return NextResponse.json(
        { error: 'Sale price must be less than original price' },
        { status: 400 }
      );
    }

    const deal = await Deal.create({
      title: body.title,
      description: body.description,
      discountPercentage: body.discountPercentage,
      originalPrice: body.originalPrice,
      salePrice: body.salePrice,
      productName: body.productName,
      image: body.image,
      startDate: startDate,
      endDate: endDate,
      isActive: body.isActive !== undefined ? body.isActive : true,
      priority: body.priority || 0,
      badge: body.badge || 'hot',
      maxQuantity: body.maxQuantity || null,
      soldCount: body.soldCount || 0,
    });

    const populatedDeal = await Deal.findById(deal._id).lean();

    return NextResponse.json(populatedDeal, { status: 201 });
  } catch (error) {
    console.error('Error creating deal:', error);
    return NextResponse.json(
      { error: 'Failed to create deal' },
      { status: 500 }
    );
  }
}
