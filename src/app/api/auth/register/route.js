import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { hashPassword, signJwt } from '@/lib/auth';

export async function POST(req) {
    try {
        await dbConnect();
        const { name, email, password } = await req.json();

        if (!name || !email || !password) {
            return NextResponse.json(
                { message: 'لطفا تمام فیلدها را پر کنید' },
                { status: 400 }
            );
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json(
                { message: 'این ایمیل قبلا ثبت شده است' },
                { status: 400 }
            );
        }

        const hashedPassword = await hashPassword(password);
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        const token = signJwt({ userId: user._id, role: user.role });

        const response = NextResponse.json(
            { message: 'ثبت نام با موفقیت انجام شد', user: { name: user.name, email: user.email, role: user.role } },
            { status: 201 }
        );

        response.cookies.set('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24 * 7, // 1 week
            path: '/',
        });

        return response;
    } catch (error) {
        console.error('Registration Error:', error);
        return NextResponse.json(
            { message: 'خطایی در ثبت نام رخ داد' },
            { status: 500 }
        );
    }
}
