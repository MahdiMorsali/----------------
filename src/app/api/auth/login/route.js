import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { comparePassword, signJwt } from '@/lib/auth';

export async function POST(req) {
    try {
        await dbConnect();
        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json(
                { message: 'لطفا ایمیل و رمز عبور را وارد کنید' },
                { status: 400 }
            );
        }

        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json(
                { message: 'کاربری با این ایمیل یافت نشد' },
                { status: 400 }
            );
        }

        const isMatch = await comparePassword(password, user.password);
        if (!isMatch) {
            return NextResponse.json(
                { message: 'رمز عبور اشتباه است' },
                { status: 400 }
            );
        }

        const token = signJwt({ userId: user._id, role: user.role });

        const response = NextResponse.json(
            { message: 'ورود موفقیت آمیز بود', user: { name: user.name, email: user.email, role: user.role } },
            { status: 200 }
        );

        response.cookies.set('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24 * 7, // 1 week
            path: '/',
        });

        return response;
    } catch (error) {
        console.error('Login Error:', error);
        return NextResponse.json(
            { message: 'خطایی در ورود رخ داد' },
            { status: 500 }
        );
    }
}
