'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function EnrollButton({ courseId, price }) {
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();
    const router = useRouter();

    const handleEnroll = async () => {
        if (!user) {
            router.push(`/auth/login?redirect=/courses/${courseId}`);
            return;
        }

        if (!confirm(`آیا مطمئن هستید که می‌خواهید در این دوره ثبت نام کنید؟ (هزینه: ${price.toLocaleString()} تومان)`)) {
            return;
        }

        setLoading(true);
        try {
            const res = await fetch('/api/enrollments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ courseId })
            });

            const data = await res.json();

            if (res.ok) {
                alert('ثبت نام با موفقیت انجام شد');
                router.push('/dashboard');
            } else {
                alert(data.message || 'خطایی رخ داد');
            }
        } catch (error) {
            alert('خطایی رخ داد');
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handleEnroll}
            disabled={loading}
            className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-md disabled:opacity-50"
        >
            {loading ? 'در حال ثبت...' : 'ثبت نام در دوره'}
        </button>
    );
}
