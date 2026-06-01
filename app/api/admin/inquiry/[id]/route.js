export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import connectDB from '../../../../../lib/db';
import Inquiry from '../../../../../models/Inquiry';
import { isAdmin } from '../../../../../middleware/auth';

/**
 * PUT /api/admin/inquiry/:id
 * Updates details or status of a specific inquiry by ID.
 * Protected: Requires JWT Admin Authorization.
 */
export async function PUT(req, { params }) {
  try {
    const adminUser = await isAdmin(req);
    if (!adminUser) {
      return NextResponse.json(
        { error: 'Unauthorized. Administrative authorization required.' },
        { status: 403 }
      );
    }

    const { id } = params;
    const body = await req.json();

    await connectDB();

    const inquiry = await Inquiry.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true
    });

    if (!inquiry) {
      return NextResponse.json(
        { error: 'Inquiry record not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Inquiry successfully updated.',
      inquiry
    });
  } catch (error) {
    console.error('Update Inquiry API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error updating inquiry.' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/admin/inquiry/:id
 * Permanently deletes a specific inquiry by ID.
 * Protected: Requires JWT Admin Authorization.
 */
export async function DELETE(req, { params }) {
  try {
    // Admin middleware authorization check
    const adminUser = await isAdmin(req);
    if (!adminUser) {
      return NextResponse.json(
        { error: 'Unauthorized. Administrative authorization required.' },
        { status: 403 }
      );
    }

    const { id } = params;
    if (!id) {
      return NextResponse.json(
        { error: 'Inquiry identifier is required.' },
        { status: 400 }
      );
    }

    await connectDB();

    // Delete the inquiry by ID
    const inquiry = await Inquiry.findByIdAndDelete(id);
    if (!inquiry) {
      return NextResponse.json(
        { error: 'Inquiry record not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Inquiry successfully deleted.'
    });
  } catch (error) {
    console.error('Delete Inquiry API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error deleting inquiry.' },
      { status: 500 }
    );
  }
}
