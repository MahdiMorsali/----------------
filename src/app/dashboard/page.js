'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function UserDashboard() {
    const { user, loading: authLoading } = useAuth();
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        if (!authLoading) {
            if (!user) {
                router.push('/auth/login');
            } else {
                fetchEnrollments();
            }
        }
    }, [user, authLoading, router]);

    const fetchEnrollments = async () => {
        try {
            const res = await fetch('/api/enrollments');
            if (res.ok) {
                const data = await res.json();
                setEnrollments(data.enrollments);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (authLoading || loading) return <div className="p-8 text-center">در حال بارگزاری...</div>;
    if (!user) return null;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex justify-between items-center mb-8 border-b pb-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">داشبورد من</h1>
                    <p className="text-gray-500 mt-1">خوش آمدید، {user.name}</p>
                </div>
            </div>

            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">دوره‌های من</h2>

            {enrollments.length === 0 ? (
                <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow text-center">
                    <p className="text-gray-500 mb-4">شما هنوز در هیچ دوره‌ای ثبت نام نکرده‌اید.</p>
                    <Link href="/courses" className="text-blue-600 hover:underline">
                        مشاهده دوره‌ها
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {enrollments.map((item) => (
                        <div key={item._id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                            <div className="p-6">
                                <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">{item.course.title}</h3>
                                <p className="text-sm text-gray-500 mb-4">تاریخ ثبت نام: {new Date(item.enrolledAt).toLocaleDateString('fa-IR')}</p>
                                <Link href={`/courses/${item.course._id}`} className="block w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 rounded transition-colors dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600">
                                    مشاهده دوره
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
