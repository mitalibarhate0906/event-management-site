export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import connectDB from '../../../../lib/db';
import Inquiry from '../../../../models/Inquiry';
import Event from '../../../../models/Event';
import Task from '../../../../models/Task';
import { isAdmin } from '../../../../middleware/auth';

/**
 * GET /api/admin/analytics
 * Compiles monthly inquiries, event categories, and budgets for Recharts visualization.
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

    // 1. Monthly inquiries trend (last 6 months)
    const monthlyInquiries = [];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const now = new Date();

    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const startOfMonth = new Date(d.getFullYear(), d.getMonth(), 1);
      const endOfMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59);

      const count = await Inquiry.countDocuments({
        createdAt: { $gte: startOfMonth, $lte: endOfMonth }
      });

      monthlyInquiries.push({
        month: `${months[d.getMonth()]} ${d.getFullYear().toString().slice(-2)}`,
        inquiries: count
      });
    }

    // 2. Category distribution
    const categories = ['Wedding', 'Party', 'Sport', 'Other'];
    const eventCategoriesData = [];

    for (const cat of categories) {
      const count = await Event.countDocuments({ eventType: cat });
      eventCategoriesData.push({
        name: cat,
        value: count
      });
    }

    // 3. Status/completion rate
    const totalEvents = await Event.countDocuments();
    const completedEvents = await Event.countDocuments({ status: 'Completed' });
    const ongoingEvents = await Event.countDocuments({ status: 'Ongoing' });
    const planningEvents = await Event.countDocuments({ status: 'Planning' });
    const cancelledEvents = await Event.countDocuments({ status: 'Cancelled' });

    // 4. Budget/Revenue sums
    const totalRevenueResult = await Event.aggregate([
      { $match: { status: { $ne: 'Cancelled' } } },
      { $group: { _id: null, total: { $sum: '$budget' } } }
    ]);
    const totalRevenue = totalRevenueResult[0]?.total || 0;

    // Budget by category
    const revenueByCategory = [];
    for (const cat of categories) {
      const result = await Event.aggregate([
        { $match: { eventType: cat, status: { $ne: 'Cancelled' } } },
        { $group: { _id: null, total: { $sum: '$budget' } } }
      ]);
      revenueByCategory.push({
        category: cat,
        revenue: result[0]?.total || 0
      });
    }

    return NextResponse.json({
      success: true,
      data: {
        totalRevenue,
        totalEvents,
        completionRate: totalEvents > 0 ? Math.round((completedEvents / totalEvents) * 100) : 0,
        monthlyInquiries,
        eventCategories: eventCategoriesData,
        revenueByCategory,
        statusDistribution: [
          { name: 'Planning', value: planningEvents },
          { name: 'Ongoing', value: ongoingEvents },
          { name: 'Completed', value: completedEvents },
          { name: 'Cancelled', value: cancelledEvents }
        ]
      }
    });
  } catch (error) {
    console.error('Analytics Fetch API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error compiling analytics data.' },
      { status: 500 }
    );
  }
}
