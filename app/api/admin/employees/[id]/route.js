export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import connectDB from '../../../../../lib/db';
import Employee from '../../../../../models/Employee';
import { isAdmin } from '../../../../../middleware/auth';

/**
 * PUT /api/admin/employees/:id
 * Updates specific employee details or status by ID.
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

    // Check if the updated email is already taken by another employee
    if (body.email) {
      const emailTaken = await Employee.findOne({ email: body.email, _id: { $ne: id } });
      if (emailTaken) {
        return NextResponse.json(
          { error: 'This email is already in use by another employee.' },
          { status: 400 }
        );
      }
    }

    const employee = await Employee.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true
    });

    if (!employee) {
      return NextResponse.json(
        { error: 'Employee record not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Employee details successfully updated.',
      employee
    });
  } catch (error) {
    console.error('Update Employee API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error updating employee.' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/admin/employees/:id
 * Permanently deletes a specific employee by ID.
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
    const employee = await Employee.findByIdAndDelete(id);

    if (!employee) {
      return NextResponse.json(
        { error: 'Employee record not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Employee successfully deleted.'
    });
  } catch (error) {
    console.error('Delete Employee API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error deleting employee.' },
      { status: 500 }
    );
  }
}
