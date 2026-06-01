export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import connectDB from '../../../../lib/db';
import Event from '../../../../models/Event';
import { isAdmin } from '../../../../middleware/auth';

/**
 * GET /api/admin/events
 * Fetch all events from database.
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
    const events = await Event.find().sort({ eventDate: 1 });

    return NextResponse.json({
      success: true,
      events
    });
  } catch (error) {
    console.error('Fetch Events API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error fetching events.' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/admin/events
 * Creates a new luxury event in the database.
 * Protected: Requires JWT Admin Authorization.
 */
export async function POST(req) {
  try {
    const adminUser = await isAdmin(req);
    if (!adminUser) {
      return NextResponse.json(
        { error: 'Unauthorized. Administrative authorization required.' },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { eventName, clientName, eventType, eventDate, venue, budget, assignedTeam, status } = body;

    if (!eventName || !clientName || !eventType || !eventDate || !venue) {
      return NextResponse.json(
        { error: 'Please provide all required fields: Event Name, Client Name, Event Type, Event Date, and Venue.' },
        { status: 400 }
      );
    }

    await connectDB();
    const newEvent = await Event.create({
      eventName,
      clientName,
      eventType,
      eventDate,
      venue,
      budget: budget || 0,
      assignedTeam: assignedTeam || 'Aurelian Concierge Team',
      status: status || 'Planning'
    });

    return NextResponse.json({
      success: true,
      message: 'Luxury event successfully created.',
      event: newEvent
    }, { status: 201 });
  } catch (error) {
    console.error('Create Event API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error creating event.' },
      { status: 500 }
    );
  }
}
