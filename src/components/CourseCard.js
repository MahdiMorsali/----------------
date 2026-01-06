'use client';

import Link from 'next/link';

export default function CourseCard({ course }) {
    return (
        <div className="group bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700 flex flex-col h-full">
            {/* Course Image */}
            <div className="relative h-48 w-full bg-gray-200 overflow-hidden">
                {course.image && course.image !== '/images/course-placeholder.jpg' ? (
                    <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                        <span className="text-white font-bold text-3xl opacity-80 select-none">
                            {course.title.charAt(0)}
                        </span>
                    </div>
                )}
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded dark:bg-blue-200 dark:text-blue-800">
                        آموزشی
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                        {course.duration}
                    </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    <Link href={`/courses/${course._id}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                        {course.title}
                    </Link>
                </h3>

                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2 flex-grow">
                    {course.description}
                </p>

                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center">
                    <div className="flex flex-col">
                        <span className="text-xs text-gray-500 dark:text-gray-400">قیمت دوره</span>
                        <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                            {course.price.toLocaleString()} تومان
                        </span>
                    </div>
                    <Link
                        href={`/courses/${course._id}`}
                        className="inline-flex items-center justify-center px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 focus:ring-4 focus:ring-gray-300 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 dark:focus:ring-gray-700 transition-colors"
                    >
                        مشاهده
                    </Link>
                </div>
            </div>
        </div>
    );
}
