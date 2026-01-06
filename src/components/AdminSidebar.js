'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, BookOpen, PlusCircle, Users, Settings } from 'lucide-react';
import clsx from 'clsx';

export default function AdminSidebar() {
    const pathname = usePathname();

    const links = [
        { name: 'داشبورد', href: '/admin', icon: LayoutDashboard },
        { name: 'لیست دوره‌ها', href: '/admin/courses', icon: BookOpen },
        { name: 'افزودن دوره', href: '/admin/courses/new', icon: PlusCircle },
        // { name: 'کاربران', href: '/admin/users', icon: Users }, // Optional
        // { name: 'تنظیمات', href: '/admin/settings', icon: Settings }, // Optional
    ];

    return (
        <aside className="w-64 bg-gray-800 text-white min-h-screen hidden md:block">
            <div className="p-4 border-b border-gray-700">
                <h2 className="text-xl font-bold">پنل مدیریت</h2>
            </div>
            <nav className="p-4 space-y-2">
                {links.map((link) => {
                    const LinkIcon = link.icon;
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={clsx(
                                'flex items-center space-x-3 space-x-reverse px-4 py-2 rounded-md hover:bg-gray-700 transition-colors',
                                {
                                    'bg-gray-700': pathname === link.href,
                                }
                            )}
                        >
                            <LinkIcon className="w-5 h-5" />
                            <span>{link.name}</span>
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
