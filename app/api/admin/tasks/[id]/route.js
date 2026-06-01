export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import connectDB from '../../../../../lib/db';
import Task from '../../../../../models/Task';
import { isAdmin } from '../../../../../middleware/auth';

/**
 * PUT /api/admin/tasks/:id
 * Updates specific task by ID (marks complete, updates title, assignee, priority, due date, etc.).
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
    const task = await Task.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true
    });

    if (!task) {
      return NextResponse.json(
        { error: 'Task record not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Task successfully updated.',
      task
    });
  } catch (error) {
    console.error('Update Task API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error updating task.' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/admin/tasks/:id
 * Permanently deletes a specific task by ID.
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
    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return NextResponse.json(
        { error: 'Task record not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Task successfully deleted.'
    });
  } catch (error) {
    console.error('Delete Task API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error deleting task.' },
      { status: 500 }
    );
  }
}
