export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import connectDB from '../../../../../lib/db';
import Event from '../../../../../models/Event';
import { isAdmin } from '../../../../../middleware/auth';

/**
 * PUT /api/admin/events/:id
 * Updates specific event by ID.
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
    const event = await Event.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true
    });

    if (!event) {
      return NextResponse.json(
        { error: 'Event record not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Luxury event successfully updated.',
      event
    });
  } catch (error) {
    console.error('Update Event API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error updating event.' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/admin/events/:id
 * Permanently deletes a specific event by ID.
 * Protected: Requires JWT Admin Authorization.
 */
export async function DELETE(req, { params }) {
  try {
    const adminUser = await isAdmin(req);
    if (!adminUser) {
      return NextResponse.json(
        { error: 'Unauthorized. Administrative authorization required.' },
        { status: 403 }
      );
    }

    const { id } = params;

    await connectDB();
    const event = await Event.findByIdAndDelete(id);

    if (!event) {
      return NextResponse.json(
        { error: 'Event record not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Luxury event successfully deleted.'
    });
  } catch (error) {
    console.error('Delete Event API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error deleting event.' },
      { status: 500 }
    );
  }
}
