'use client';

export default function AdminDashboard() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white">داشبورد مدیریت</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h3 className="text-gray-500 text-sm font-medium">تعداد دوره‌ها</h3>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">--</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h3 className="text-gray-500 text-sm font-medium">تعداد دانشجویان</h3>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">--</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h3 className="text-gray-500 text-sm font-medium">تعداد ثبت‌نام‌ها</h3>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">--</p>
                </div>
            </div>
        </div>
    );
}
