export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import connectDB from '../../../../lib/db';
import Task from '../../../../models/Task';
import { isAdmin } from '../../../../middleware/auth';

/**
 * GET /api/admin/tasks
 * Fetch all tasks from the database.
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
    const tasks = await Task.find().sort({ dueDate: 1 });

    return NextResponse.json({
      success: true,
      tasks
    });
  } catch (error) {
    console.error('Fetch Tasks API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error fetching tasks.' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/admin/tasks
 * Creates a new task in the database.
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
    const { taskTitle, description, assignedEmployee, priority, dueDate, status } = body;

    if (!taskTitle || !assignedEmployee || !dueDate) {
      return NextResponse.json(
        { error: 'Please provide all required fields: Task Title, Assigned Employee, and Due Date.' },
        { status: 400 }
      );
    }

    await connectDB();
    const newTask = await Task.create({
      taskTitle,
      description: description || '',
      assignedEmployee,
      priority: priority || 'Medium',
      dueDate,
      status: status || 'Pending'
    });

    return NextResponse.json({
      success: true,
      message: 'Task successfully created and assigned.',
      task: newTask
    }, { status: 201 });
  } catch (error) {
    console.error('Create Task API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error creating task.' },
      { status: 500 }
    );
  }
}
