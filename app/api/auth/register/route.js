export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import connectDB from '../../../../lib/db';
import User from '../../../../models/User';

export async function POST(req) {
  try {
    await connectDB();
    const { name, email, password, role } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Please specify name, email, and password.' },
        { status: 400 }
      );
    }

    // Check if email already registered
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: 'This email is already in use.' },
        { status: 400 }
      );
    }

    // Create new user (Bcrypt hashing will trigger automatically in Schema pre-save)
    const user = await User.create({
      name,
      email,
      password,
      role: role || 'user'
    });

    return NextResponse.json(
      { 
        success: true,
        message: 'Account successfully registered.',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Register API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Server error encountered during registration.' },
      { status: 500 }
    );
  }
}
