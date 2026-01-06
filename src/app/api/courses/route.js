import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Course from '@/models/Course';
import { verifyJwt } from '@/lib/auth';

export async function GET() {
    try {
        await dbConnect();
        const courses = await Course.find({}).sort({ createdAt: -1 });
        return NextResponse.json({ courses }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching courses' }, { status: 500 });
    }
}

export async function POST(req) {
    try {
        const token = req.cookies.get('token')?.value;
        if (!token) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }
        const payload = verifyJwt(token);
        if (!payload || payload.role !== 'admin') {
            return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
        }

        await dbConnect();
        const body = await req.json();
        const course = await Course.create(body);

        return NextResponse.json({ course, message: 'دوره با موفقیت ایجاد شد' }, { status: 201 });
    } catch (error) {
        console.error('Create Course Error:', error);
        return NextResponse.json({ message: 'Error creating course' }, { status: 500 });
    }
}
