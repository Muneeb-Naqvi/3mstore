import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Deal from '@/models/Deal';

// GET single deal
export async function GET(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;
    const deal = await Deal.findById(id).lean();

    if (!deal) {
      return NextResponse.json(
        { error: 'Deal not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(deal);
  } catch (error) {
    console.error('Error fetching deal:', error);
    return NextResponse.json(
      { error: 'Failed to fetch deal' },
      { status: 500 }
    );
  }
}

// PUT update deal
export async function PUT(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;
    const body = await request.json();

    // Check if deal exists
    const existingDeal = await Deal.findById(id);
    if (!existingDeal) {
      return NextResponse.json(
        { error: 'Deal not found' },
        { status: 404 }
      );
    }

    // Validate dates if provided
    if (body.startDate && body.endDate) {
      const startDate = new Date(body.startDate);
      const endDate = new Date(body.endDate);

      if (endDate <= startDate) {
        return NextResponse.json(
          { error: 'End date must be after start date' },
          { status: 400 }
        );
      }
    }

    // Validate prices if provided
    if (body.originalPrice && body.salePrice) {
      if (body.salePrice >= body.originalPrice) {
        return NextResponse.json(
          { error: 'Sale price must be less than original price' },
          { status: 400 }
        );
      }
    }

    // Update deal
    const updatedDeal = await Deal.findByIdAndUpdate(
      id,
      { $set: body },
      { new: true, runValidators: true }
    );

    return NextResponse.json(updatedDeal);
  } catch (error) {
    console.error('Error updating deal:', error);
    return NextResponse.json(
      { error: 'Failed to update deal' },
      { status: 500 }
    );
  }
}

// DELETE deal
export async function DELETE(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;

    const deal = await Deal.findById(id);
    if (!deal) {
      return NextResponse.json(
        { error: 'Deal not found' },
        { status: 404 }
      );
    }

    await Deal.findByIdAndDelete(id);

    return NextResponse.json({ message: 'Deal deleted successfully' });
  } catch (error) {
    console.error('Error deleting deal:', error);
    return NextResponse.json(
      { error: 'Failed to delete deal' },
      { status: 500 }
    );
  }
}
