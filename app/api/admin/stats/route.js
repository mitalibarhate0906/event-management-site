export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import connectDB from '../../../../lib/db';
import Inquiry from '../../../../models/Inquiry';
import Event from '../../../../models/Event';
import Task from '../../../../models/Task';
import { isAdmin } from '../../../../middleware/auth';

/**
 * GET /api/admin/stats
 * Aggregates statistics across inquiries, events, and tasks for the administrative dashboard.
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

    // 1. Core counter metrics
    const totalInquiries = await Inquiry.countDocuments();
    
    const activeEvents = await Event.countDocuments({
      status: { $in: ['Planning', 'Ongoing'] }
    });

    const pendingTasks = await Task.countDocuments({
      status: { $in: ['Pending', 'In Progress'] }
    });

    const completedEvents = await Event.countDocuments({
      status: 'Completed'
    });

    // 2. Recent lists for overview tables
    const recentInquiries = await Inquiry.find()
      .sort({ createdAt: -1 })
      .limit(5);

    const upcomingEvents = await Event.find({
      eventDate: { $gte: new Date() },
      status: { $ne: 'Cancelled' }
    })
      .sort({ eventDate: 1 })
      .limit(3);

    // 3. Compile a recent activity feed
    const rawInquiries = await Inquiry.find().sort({ createdAt: -1 }).limit(5);
    const rawEvents = await Event.find().sort({ createdAt: -1 }).limit(5);
    const rawTasks = await Task.find().sort({ createdAt: -1 }).limit(5);

    const activities = [];

    rawInquiries.forEach(inq => {
      activities.push({
        id: inq._id,
        type: 'inquiry',
        title: `New Curation Request: ${inq.name}`,
        desc: `Category: ${inq.eventType} Event`,
        time: inq.createdAt
      });
    });

    rawEvents.forEach(evt => {
      activities.push({
        id: evt._id,
        type: 'event',
        title: `Luxury Event Scheduled: ${evt.eventName}`,
        desc: `Client: ${evt.clientName} at ${evt.venue}`,
        time: evt.createdAt || new Date()
      });
    });

    rawTasks.forEach(tsk => {
      activities.push({
        id: tsk._id,
        type: 'task',
        title: `Operations Task Delegated: ${tsk.taskTitle}`,
        desc: `Assigned to: ${tsk.assignedEmployee} (Priority: ${tsk.priority})`,
        time: tsk.createdAt || new Date()
      });
    });

    // Sort combined activities by time descending and limit to 5
    const recentActivities = activities
      .sort((a, b) => new Date(b.time) - new Date(a.time))
      .slice(0, 5);

    // 4. Task Overview priority and status distribution
    const taskStatusCounts = {
      Pending: await Task.countDocuments({ status: 'Pending' }),
      'In Progress': await Task.countDocuments({ status: 'In Progress' }),
      Completed: await Task.countDocuments({ status: 'Completed' })
    };

    return NextResponse.json({
      success: true,
      stats: {
        totalInquiries,
        activeEvents,
        pendingTasks,
        completedEvents
      },
      recentInquiries,
      upcomingEvents,
      recentActivities,
      taskStatusCounts
    });
  } catch (error) {
    console.error('Fetch Stats API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error fetching dashboard statistics.' },
      { status: 500 }
    );
  }
}
