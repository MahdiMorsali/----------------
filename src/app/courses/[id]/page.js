import dbConnect from '@/lib/db';
import Course from '@/models/Course';
import { notFound } from 'next/navigation';
import EnrollButton from '@/components/EnrollButton';

async function getCourse(id) {
    await dbConnect();
    try {
        const course = await Course.findById(id);
        return course;
    } catch (e) {
        return null;
    }
}

export default async function CourseDetailPage({ params }) {
    const course = await getCourse(params.id);

    if (!course) {
        notFound();
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="lg:flex lg:gap-12">
                <div className="lg:w-2/3">
                    <h1 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white leading-tight">
                        {course.title}
                    </h1>
                    <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
                        <p className="whitespace-pre-wrap leading-relaxed">{course.description}</p>
                    </div>
                </div>

                <div className="lg:w-1/3 mt-8 lg:mt-0">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg sticky top-24">
                        <div className="mb-6">
                            <span className="text-gray-500 dark:text-gray-400 block mb-1 text-sm">قیمت دوره</span>
                            <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                                {course.price.toLocaleString()} تومان
                            </span>
                        </div>
                        <div className="mb-6">
                            <span className="text-gray-500 dark:text-gray-400 block mb-1 text-sm">مدت زمان</span>
                            <span className="text-lg font-medium text-gray-800 dark:text-white">
                                {course.duration}
                            </span>
                        </div>

                        <div className="space-y-3">
                            <EnrollButton courseId={course._id.toString()} price={course.price} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
