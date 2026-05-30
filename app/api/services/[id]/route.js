export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import connectDB from '../../../../lib/db';
import Service from '../../../../models/Service';
import { isAdmin } from '../../../../middleware/auth';

/**
 * Admin PUT: Update a single service by ID
 */
export async function PUT(req, { params }) {
  try {
    // Admin middleware authorization check
    const adminUser = await isAdmin(req);
    if (!adminUser) {
      return NextResponse.json(
        { error: 'Unauthorized. Admin authorization required.' },
        { status: 403 }
      );
    }

    const { id } = params;
    await connectDB();
    const data = await req.json();

    const service = await Service.findByIdAndUpdate(id, data, { 
      new: true, 
      runValidators: true 
    });
    
    if (!service) {
      return NextResponse.json(
        { error: 'Service not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Service successfully updated.',
      service
    });
  } catch (error) {
    console.error('Update Service API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error updating service.' },
      { status: 500 }
    );
  }
}

/**
 * Admin DELETE: Delete a single service by ID
 */
export async function DELETE(req, { params }) {
  try {
    // Admin middleware authorization check
    const adminUser = await isAdmin(req);
    if (!adminUser) {
      return NextResponse.json(
        { error: 'Unauthorized. Admin authorization required.' },
        { status: 403 }
      );
    }

    const { id } = params;
    await connectDB();

    const service = await Service.findByIdAndDelete(id);
    if (!service) {
      return NextResponse.json(
        { error: 'Service not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Service successfully deleted.'
    });
  } catch (error) {
    console.error('Delete Service API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error deleting service.' },
      { status: 500 }
    );
  }
}
