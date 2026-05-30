export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import connectDB from '../../../lib/db';
import Inquiry from '../../../models/Inquiry';
import { sendInquiryEmails } from '../../../utils/email';

export async function POST(req) {
  try {
    await connectDB();
    const { name, email, phone, eventType, message } = await req.json();

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Please provide all required fields: name, email, phone, and message.' },
        { status: 400 }
      );
    }

    // Create inquiry record in Database
    const inquiry = await Inquiry.create({
      name,
      email,
      phone,
      eventType: eventType || 'Other',
      message
    });

    // Dispatches customer receipt and admin alerts in background
    await sendInquiryEmails({ name, email, phone, eventType, message });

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
