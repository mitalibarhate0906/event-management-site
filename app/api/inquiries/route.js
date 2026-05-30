export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import connectDB from '../../../lib/db';
import Inquiry from '../../../models/Inquiry';
import { isAdmin } from '../../../middleware/auth';

export async function GET(req) {
  try {
    // Admin checking middleware validation
    const adminUser = await isAdmin(req);
    if (!adminUser) {
      return NextResponse.json(
        { error: 'Unauthorized. Admin authorization required.' },
        { status: 403 }
      );
    }

    await connectDB();
    
    // Retrieve inquiries sorted by newest first
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      inquiries
    });
  } catch (error) {
    console.error('List Inquiries API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error listing inquiries.' },
      { status: 500 }
    );
  }
}
