import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Enrollment from '@/models/Enrollment';
import Course from '@/models/Course'; // Ensure Course model is registered
import { verifyJwt } from '@/lib/auth';

export async function GET(req) {
    try {
        const token = req.cookies.get('token')?.value;
        if (!token) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const payload = verifyJwt(token);
        if (!payload) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        await dbConnect();
        const enrollments = await Enrollment.find({ user: payload.userId })
            .populate('course')
            .sort({ enrolledAt: -1 });

        return NextResponse.json({ enrollments }, { status: 200 });
    } catch (error) {
        console.error('Fetch Enrollments Error:', error);
        return NextResponse.json({ message: 'Error fetching enrollments' }, { status: 500 });
    }
}

export async function POST(req) {
    try {
        const token = req.cookies.get('token')?.value;
        if (!token) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const payload = verifyJwt(token);
        if (!payload) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const { courseId } = await req.json();
        if (!courseId) return NextResponse.json({ message: 'Course ID required' }, { status: 400 });

        await dbConnect();

        // Check availability, duplications, etc.
        const exists = await Enrollment.findOne({ user: payload.userId, course: courseId });
        if (exists) {
            return NextResponse.json({ message: 'Already enrolled' }, { status: 400 });
        }

        const enrollment = await Enrollment.create({
            user: payload.userId,
            course: courseId
        });

        return NextResponse.json({ message: 'Enrollment successful', enrollment }, { status: 201 });
    } catch (error) {
        console.error('Enroll Error:', error);
        return NextResponse.json({ message: 'Error enrolling' }, { status: 500 });
    }
}
