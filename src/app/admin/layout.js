'use client';

import AdminSidebar from '@/components/AdminSidebar';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AdminLayout({ children }) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading) {
            if (!user) {
                router.push('/auth/login');
            } else if (user.role !== 'admin') {
                router.push('/dashboard'); // Or 403 page
            }
        }
    }, [user, loading, router]);

    if (loading) {
        return <div className="flex justify-center items-center min-h-screen">در حال بارگزاری...</div>;
    }

    if (!user || user.role !== 'admin') {
        return null; // Or unauthorized message before redirect
    }

    return (
        <div className="flex min-h-screen">
            <AdminSidebar />
            <main className="flex-1 p-8 bg-gray-100 dark:bg-gray-900 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
