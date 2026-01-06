'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Menu, X, User as UserIcon } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white shadow-md dark:bg-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link href="/" className="text-xl font-bold text-blue-600 dark:text-blue-400">
                            دوره آموزشی
                        </Link>
                        <div className="hidden md:block mr-10">
                            <div className="flex items-baseline space-x-4 space-x-reverse">
                                <Link href="/courses" className="text-gray-700 hover:text-blue-600 dark:text-gray-200 px-3 py-2 rounded-md text-sm font-medium">
                                    دوره‌ها
                                </Link>
                                {/* Add more links here */}
                            </div>
                        </div>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-4 flex items-center md:ml-6">
                            {user ? (
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-2">
                                        <UserIcon className="h-5 w-5 text-gray-500" />
                                        <span className="text-sm text-gray-700 dark:text-gray-200">{user.name}</span>
                                    </div>
                                    {user.role === 'admin' && (
                                        <Link href="/admin" className="text-sm font-medium text-red-500 hover:text-red-600">
                                            پنل مدیریت
                                        </Link>
                                    )}
                                    <Link href="/dashboard" className="text-sm font-medium text-gray-500 hover:text-gray-700 dark:text-gray-300">
                                        داشبورد
                                    </Link>
                                    <button onClick={logout} className="text-sm font-medium text-red-500 hover:text-red-700">
                                        خروج
                                    </button>
                                </div>
                            ) : (
                                <div className="flex items-center gap-4">
                                    <Link href="/auth/login" className="text-gray-700 hover:text-blue-600 dark:text-gray-200">
                                        ورود
                                    </Link>
                                    <Link href="/auth/register" className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">
                                        ثبت نام
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
                        >
                            {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link href="/courses" className="text-gray-700 hover:text-blue-600 dark:text-gray-200 block px-3 py-2 rounded-md text-base font-medium">
                            دوره‌ها
                        </Link>
                        {!user && (
                            <>
                                <Link href="/auth/login" className="text-gray-700 hover:text-blue-600 dark:text-gray-200 block px-3 py-2 rounded-md text-base font-medium">
                                    ورود
                                </Link>
                                <Link href="/auth/register" className="text-gray-700 hover:text-blue-600 dark:text-gray-200 block px-3 py-2 rounded-md text-base font-medium">
                                    ثبت نام
                                </Link>
                            </>
                        )}
                        {user && (
                            <>
                                <Link href="/dashboard" className="text-gray-700 hover:text-blue-600 dark:text-gray-200 block px-3 py-2 rounded-md text-base font-medium">
                                    داشبورد
                                </Link>
                                <button onClick={logout} className="text-left w-full text-red-500 hover:text-red-700 block px-3 py-2 rounded-md text-base font-medium">
                                    خروج
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
