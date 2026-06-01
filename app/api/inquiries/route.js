export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import connectDB from '../../../lib/db';
import Inquiry from '../../../models/Inquiry';
import { isAdmin } from '../../../middleware/auth';
import { sendInquiryEmails } from '../../../utils/email';

/**
 * GET /api/inquiries
 * Retrieves all client inquiries, sorted by newest first.
 * Protected: Requires JWT Admin Authorization.
 */
export async function GET(req) {
  try {
    const adminUser = await isAdmin(req);
    if (!adminUser) {
      return NextResponse.json(
        { error: 'Unauthorized. Administrative authorization required.' },
        { status: 403 }
      );
    }

    await connectDB();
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

/**
 * POST /api/inquiries
 * Transmits a new client inquiry, saves it to MongoDB, and dispatches background emails.
 */
export async function POST(req) {
  try {
    await connectDB();
    const { name, email, phone, eventType, budget, eventDate, message } = await req.json();

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Please provide all required fields: name, email, phone, and message.' },
        { status: 400 }
      );
    }

    // Create inquiry record in MongoDB
    const inquiry = await Inquiry.create({
      name,
      email,
      phone,
      eventType: eventType || 'Other',
      budget: budget || null,
      eventDate: eventDate || null,
      message,
      status: 'New'
    });

    // Dispatches customer receipt and admin alerts in background
    try {
      await sendInquiryEmails({ name, email, phone, eventType, message });
    } catch (emailError) {
      console.warn('Background email notifications failed:', emailError.message);
    }

    return NextResponse.json({
      success: true,
      message: 'Your inquiry has been successfully transmitted. A curation concierge will connect with you soon.',
      inquiry
    }, { status: 201 });
  } catch (error) {
    console.error('Inquiry Submission API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error during inquiry transmission.' },
      { status: 500 }
    );
  }
}
