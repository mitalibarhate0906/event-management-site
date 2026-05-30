export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import connectDB from '../../../lib/db';
import Service from '../../../models/Service';
import { isAdmin } from '../../../middleware/auth';

/**
 * Public GET: Retrieve all luxury services
 */
export async function GET(req) {
  try {
    await connectDB();
    const services = await Service.find().sort({ createdAt: -1 });
    return NextResponse.json({
      success: true,
      services
    });
  } catch (error) {
    console.error('List Services API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error listing services.' },
      { status: 500 }
    );
  }
}

/**
 * Admin POST: Create a new luxury service
 */
export async function POST(req) {
  try {
    // Admin middleware authorization check
    const adminUser = await isAdmin(req);
    if (!adminUser) {
      return NextResponse.json(
        { error: 'Unauthorized. Admin authorization required.' },
        { status: 403 }
      );
    }

    await connectDB();
    const { title, category, description, image } = await req.json();

    if (!title || !category || !description || !image) {
      return NextResponse.json(
        { error: 'Please provide all fields: title, category, description, and image.' },
        { status: 400 }
      );
    }

    const service = await Service.create({
      title,
      category,
      description,
      image
    });

    return NextResponse.json({
      success: true,
      message: 'Service successfully created.',
      service
    }, { status: 201 });
  } catch (error) {
    console.error('Create Service API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error creating service.' },
      { status: 500 }
    );
  }
}
