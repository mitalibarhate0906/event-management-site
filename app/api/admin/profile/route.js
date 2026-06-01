export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import connectDB from '../../../../lib/db';
import User from '../../../../models/User';
import { isAdmin } from '../../../../middleware/auth';

/**
 * PUT /api/admin/profile
 * Updates the active admin's profile name, email, or password.
 * Protected: Requires JWT Admin Authorization.
 */
export async function PUT(req) {
  try {
    const adminUser = await isAdmin(req);
    if (!adminUser) {
      return NextResponse.json(
        { error: 'Unauthorized. Administrative authorization required.' },
        { status: 403 }
      );
    }

    const { name, email, password } = await req.json();

    await connectDB();

    // Find the current admin document in the database
    const admin = await User.findById(adminUser.id);
    if (!admin) {
      return NextResponse.json(
        { error: 'Admin record not found.' },
        { status: 404 }
      );
    }

    // Verify if email is already taken by another user
    if (email && email.toLowerCase() !== admin.email) {
      const emailExists = await User.findOne({ email: email.toLowerCase() });
      if (emailExists) {
        return NextResponse.json(
          { error: 'An account with this email is already registered.' },
          { status: 400 }
        );
      }
      admin.email = email.toLowerCase();
    }

    if (name) admin.name = name;
    if (password) admin.password = password; // Pre-save hooks will encrypt this securely

    // Save the document to trigger pre-save Bcrypt hashing hooks
    await admin.save();

    return NextResponse.json({
      success: true,
      message: 'Administrative profile successfully updated.',
      user: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });
  } catch (error) {
    console.error('Update Profile API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error updating admin profile.' },
      { status: 500 }
    );
  }
}
