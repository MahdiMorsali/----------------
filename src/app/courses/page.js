import Link from 'next/link';
import dbConnect from '@/lib/db';
import Course from '@/models/Course';

export const dynamic = 'force-dynamic';

async function getCourses() {
    await dbConnect();
    return Course.find({}).sort({ createdAt: -1 });
}

export default async function CoursesPage() {
    const courses = await getCourses();

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white border-r-4 border-blue-600 pr-4">
                دوره‌های آموزشی
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {courses.length === 0 ? (
                    <p className="text-gray-500">هنوز دوره‌ای ثبت نشده است.</p>
                ) : (
                    courses.map((course) => (
                        <div key={course._id} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                            {/* <div className="h-48 bg-gray-200 w-full object-cover" /> Placeholder for image */}
                            <div className="p-6">
                                <h2 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                                    <Link href={`/courses/${course._id}`} className="hover:text-blue-600 transition-colors">
                                        {course.title}
                                    </Link>
                                </h2>
                                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                                    {course.description}
                                </p>
                                <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 border-t pt-4 dark:border-gray-700">
                                    <span>{course.duration}</span>
                                    <span className="font-bold text-lg text-blue-600 dark:text-blue-400">
                                        {course.price.toLocaleString()} تومان
                                    </span>
                                </div>
                                <Link
                                    href={`/courses/${course._id}`}
                                    className="mt-4 block w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-lg transition-colors dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white"
                                >
                                    مشاهده دوره
                                </Link>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
