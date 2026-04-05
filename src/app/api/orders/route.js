import { connectDB } from '@/lib/mongodb';
import Order from '@/models/Order';
import Product from '@/models/Product';
import { sendOrderConfirmationEmail, validateEmail } from '@/lib/email';
import { auth } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const dbConnection = await connectDB();

    if (!dbConnection) {
      return NextResponse.json(
        { error: 'Database connection failed. Please try again later.' },
        { status: 503 }
      );
    }

    const body = await req.json();
    console.log('[v0] Order request body:', JSON.stringify(body, null, 2));

    const { items, shippingAddress, totalAmount, paymentMethod } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Cart items are required' },
        { status: 400 }
      );
    }

    if (!shippingAddress || !totalAmount) {
      return NextResponse.json(
        { error: 'Shipping address and total amount are required' },
        { status: 400 }
      );
    }

    // Validate email
    const emailValidation = validateEmail(shippingAddress.email);
    if (!emailValidation.valid) {
      return NextResponse.json(
        { error: emailValidation.error },
        { status: 400 }
      );
    }

    // Generate order number
    const count = await Order.countDocuments();
    const orderNumber = `ORD-${Date.now()}-${count + 1}`;
    console.log('[v0] Generated order number:', orderNumber);

    // Create order
    const orderData = {
      orderNumber,
      userId: session.user.id,
      items,
      shippingAddress,
      totalAmount,
      paymentMethod: paymentMethod || 'cod',
      orderStatus: 'pending',
      paymentStatus: 'pending',
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days
    };

    console.log('[v0] Creating order with data:', JSON.stringify(orderData, null, 2));

    const order = await Order.create(orderData);
    console.log('[v0] Order created successfully:', order.orderNumber);

    // Update product stock (non-critical, don't fail order if this fails)
    try {
      for (const item of items) {
        await Product.findByIdAndUpdate(
          item.productId,
          { $inc: { stock: -item.quantity } },
          { new: true }
        );
      }
      console.log('[v0] Product stock updated successfully');
    } catch (stockError) {
      console.error('[v0] Stock update failed (non-critical):', stockError);
      // Don't fail the order if stock update fails
    }

    // Send order confirmation email to both customer and admin (non-critical, don't fail order if this fails)
    try {
      const User = (await import('@/models/User')).default;
      const user = await User.findById(session.user.id);
      if (user) {
        await sendOrderConfirmationEmail({
          name: user.name,
          email: user.email,
          orderNumber: order.orderNumber,
          items: items.map((item) => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price,
          })),
          totalAmount,
          estimatedDelivery: order.estimatedDelivery?.toLocaleDateString(),
          phone: shippingAddress.phone,
          address: `${shippingAddress.street}, ${shippingAddress.city}, ${shippingAddress.state} ${shippingAddress.zipCode}, ${shippingAddress.country}`,
        });
      }
    } catch (emailError) {
      console.error('[v0] Email sending failed (non-critical):', emailError);
      // Don't fail the order if email fails
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Order placed successfully',
        order,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[v0] Order creation error:', error);
    console.error('[v0] Error details:', {
      message: error.message,
      name: error.name,
      code: error.code,
      stack: error.stack,
    });
    
    // Provide more specific error messages
    let errorMessage = 'Failed to create order';
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      errorMessage = `Validation error: ${validationErrors.join(', ')}`;
    } else if (error.code === 11000) {
      errorMessage = 'Duplicate order number. Please try again.';
    } else if (error.message) {
      errorMessage = error.message;
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

export async function GET(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const dbConnection = await connectDB();

    if (!dbConnection) {
      return NextResponse.json(
        { error: 'Database connection failed. Please try again later.' },
        { status: 503 }
      );
    }

    const orders = await Order.find({ userId: session.user.id })
      .populate('items.productId', 'name')
      .sort({ createdAt: -1 })
      .lean();

    const response = NextResponse.json({
      success: true,
      orders,
    });
    
    // Add caching headers for better performance
    response.headers.set('Cache-Control', 'public, s-maxage=30, stale-while-revalidate=60');
    
    return response;
  } catch (error) {
    console.error('[v0] Orders fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}

export async function PUT(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const dbConnection = await connectDB();

    if (!dbConnection) {
      return NextResponse.json(
        { error: 'Database connection failed. Please try again later.' },
        { status: 503 }
      );
    }

    const body = await req.json();
    const { orderId, orderStatus, trackingNumber, notes } = body;

    if (!orderId) {
      return NextResponse.json(
        { error: 'Order ID is required' },
        { status: 400 }
      );
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return NextResponse.json(
        { error: 'Order not found' },
        { status: 404 }
      );
    }

    // Update order fields
    if (orderStatus) order.orderStatus = orderStatus;
    if (trackingNumber) order.trackingNumber = trackingNumber;
    if (notes) order.notes = notes;

    await order.save();

    // Send order update email (non-critical)
    try {
      const User = (await import('@/models/User')).default;
      const user = await User.findById(order.userId);
      if (user) {
        const { sendOrderUpdateEmail } = await import('@/lib/email');
        await sendOrderUpdateEmail({
          name: user.name,
          email: user.email,
          orderNumber: order.orderNumber,
          status: orderStatus || order.orderStatus,
          trackingNumber: order.trackingNumber,
          estimatedDelivery: order.estimatedDelivery?.toLocaleDateString(),
          notes: order.notes,
        });
      }
    } catch (emailError) {
      console.error('[v0] Order update email failed (non-critical):', emailError);
    }

    return NextResponse.json({
      success: true,
      message: 'Order updated successfully',
      order,
    });
  } catch (error) {
    console.error('[v0] Order update error:', error);
    return NextResponse.json(
      { error: 'Failed to update order' },
      { status: 500 }
    );
  }
}
