import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import { sendWelcomeEmail } from '@/lib/email';
import bcryptjs from 'bcryptjs';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const dbConnection = await connectDB();

    // Check if MongoDB is connected
    if (!dbConnection) {
      return NextResponse.json(
        { error: 'Database connection failed. Please check your MongoDB configuration.' },
        { status: 503 }
      );
    }

    const { name, email, password, confirmPassword } = await req.json();

    // Validation
    if (!name || !email || !password || !confirmPassword) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    if (name.length < 3) {
      return NextResponse.json(
        { error: 'Name must be at least 3 characters long' },
        { status: 400 }
      );
    }

    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters long' },
        { status: 400 }
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { error: 'Passwords do not match' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists with this email' },
        { status: 409 }
      );
    }

    // Hash password
    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(password, salt);

    // Create user
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      provider: 'credentials',
    });

    // Send welcome email (don't await to avoid blocking response)
    sendWelcomeEmail({ name: user.name, email: user.email }).catch(err => {
      console.error('Failed to send welcome email:', err);
    });

    return NextResponse.json(
      {
        success: true,
        message: 'User registered successfully. Welcome email sent.',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[v0] Signup error:', error);
    
    // Provide more specific error messages
    if (error.name === 'MongoServerError') {
      if (error.code === 8000) {
        return NextResponse.json(
          { error: 'Database authentication failed. Please check MongoDB credentials.' },
          { status: 503 }
        );
      }
    }
    
    return NextResponse.json(
      { error: 'An error occurred during signup' },
      { status: 500 }
    );
  }
}
