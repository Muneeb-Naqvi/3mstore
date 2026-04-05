import { connectDB } from '@/lib/mongodb';
import Product from '@/models/Product';
import { dummyProducts } from '@/utils/dummyProducts';
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';

export async function GET(req, { params }) {
  const { id } = await params;
  let product = null;
  let relatedProducts = [];

  try {
    // Try to connect to MongoDB
    const conn = await connectDB();
    
    if (conn && mongoose.Types.ObjectId.isValid(id)) {
      // Try MongoDB query if connected and valid ID
      try {
        product = await Product.findById(id).lean();
        if (product) {
          relatedProducts = await Product.find({
            category: product.category,
            _id: { $ne: id },
            isActive: { $ne: false },
          })
            .limit(4)
            .lean();
        }
      } catch (e) {
        console.log('[v0] MongoDB query failed, using dummy data');
      }
    }
  } catch (e) {
    console.log('[v0] Database connection failed, using dummy data');
  }

  // Fallback to dummy data if product not found
  if (!product) {
    const dummyIndex = parseInt(id);
    if (!isNaN(dummyIndex) && dummyIndex >= 0 && dummyIndex < dummyProducts.length) {
      product = { ...dummyProducts[dummyIndex], _id: `dummy-${dummyIndex}` };
      relatedProducts = dummyProducts
        .filter((p, idx) => p.category === product.category && idx !== dummyIndex)
        .slice(0, 4)
        .map((p, idx) => ({ ...p, _id: `dummy-${idx}` }));
    } else {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }
  }

  return NextResponse.json({
    success: true,
    product,
    relatedProducts,
  });
}

export async function PUT(req, { params }) {
  try {
    const dbConnection = await connectDB();

    if (!dbConnection) {
      return NextResponse.json(
        { error: 'Database connection failed. Please try again later.' },
        { status: 503 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: 'Invalid product ID' },
        { status: 400 }
      );
    }

    const updateData = await req.json();

    const product = await Product.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Product updated successfully',
      product,
    });
  } catch (error) {
    console.error('[v0] Product update error:', error);
    return NextResponse.json(
      { error: 'Failed to update product' },
      { status: 500 }
    );
  }
}

export async function DELETE(req, { params }) {
  try {
    const dbConnection = await connectDB();

    if (!dbConnection) {
      return NextResponse.json(
        { error: 'Database connection failed. Please try again later.' },
        { status: 503 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: 'Invalid product ID' },
        { status: 400 }
      );
    }

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Product deleted successfully',
    });
  } catch (error) {
    console.error('[v0] Product deletion error:', error);
    return NextResponse.json(
      { error: 'Failed to delete product' },
      { status: 500 }
    );
  }
}
