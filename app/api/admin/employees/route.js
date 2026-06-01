export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import connectDB from '../../../../lib/db';
import Employee from '../../../../models/Employee';
import { isAdmin } from '../../../../middleware/auth';

/**
 * GET /api/admin/employees
 * Fetch all employees from the database.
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
    const employees = await Employee.find().sort({ name: 1 });

    return NextResponse.json({
      success: true,
      employees
    });
  } catch (error) {
    console.error('Fetch Employees API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error fetching employees.' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/admin/employees
 * Creates a new employee in the database.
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
    const { name, email, phone, designation, profileImage, status } = body;

    if (!name || !email || !designation) {
      return NextResponse.json(
        { error: 'Please provide all required fields: Name, Email, and Designation.' },
        { status: 400 }
      );
    }

    await connectDB();
    
    // Check if employee with the same email already exists
    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) {
      return NextResponse.json(
        { error: 'An employee with this email is already registered.' },
        { status: 400 }
      );
    }

    const newEmployee = await Employee.create({
      name,
      email,
      phone: phone || '',
      designation,
      profileImage: profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      status: status || 'Active'
    });

    return NextResponse.json({
      success: true,
      message: 'Employee successfully registered.',
      employee: newEmployee
    }, { status: 201 });
  } catch (error) {
    console.error('Create Employee API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error registering employee.' },
      { status: 500 }
    );
  }
}
