export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import connectDB from '../../../../lib/db';
import Inquiry from '../../../../models/Inquiry';
import { isAdmin } from '../../../../middleware/auth';

/**
 * GET /api/admin/inquiries
 * Retrieves all client inquiries, sorted by newest first.
 * Protected: Requires JWT Admin Authorization.
 */
export async function GET(req) {
  try {
    // Admin middleware authorization check
    const adminUser = await isAdmin(req);
    if (!adminUser) {
      return NextResponse.json(
        { error: 'Unauthorized. Administrative authorization required.' },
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
    console.error('List Admin Inquiries API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error listing inquiries.' },
      { status: 500 }
    );
  }
}
