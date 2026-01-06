import Link from 'next/link';
import dbConnect from '@/lib/db';
import Course from '@/models/Course';
import CourseCard from '@/components/CourseCard';
import { BookOpen, Users, Award, Clock } from 'lucide-react';

export const dynamic = 'force-dynamic';

async function getFeaturedCourses() {
    await dbConnect();
    // Fetch top 3 latest courses
    return Course.find({}).sort({ createdAt: -1 }).limit(3);
}

export default async function Home() {
    const featuredCourses = await getFeaturedCourses();

    return (
        <main className="min-h-screen bg-gray-50 dark:bg-gray-900">

            {/* Hero Section */}
            <section className="relative bg-white dark:bg-gray-900 overflow-hidden pt-10 pb-20 lg:pt-28">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto">
                        <h1 className="text-4xl text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 font-extrabold tracking-tight sm:text-6xl mb-6 leading-tight pb-2">
                            مهارت‌های آینده را امروز بیاموزید
                        </h1>
                        <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 mb-10 leading-relaxed">
                            با دسترسی به بهترین دوره‌های آموزشی، مسیر شغلی خود را متحول کنید.
                            یادگیری عمیق، پروژه‌محور و کاربردی را با ما تجربه کنید.
                        </p>
                        <div className="flex justify-center gap-4 flex-col sm:flex-row">
                            <Link href="/courses" className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-xl transition-all transform hover:-translate-y-1">
                                شروع یادگیری
                            </Link>
                            <Link href="/auth/register" className="px-8 py-4 bg-white text-gray-800 font-bold rounded-xl shadow-lg border border-gray-200 hover:bg-gray-50 hover:text-blue-600 transition-all dark:bg-gray-800 dark:text-white dark:border-gray-700 dark:hover:bg-gray-700">
                                ثبت نام رایگان
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Abstract Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-30 pointer-events-none">
                    <div className="absolute -top-1/2 -left-1/4 w-[1000px] h-[1000px] bg-blue-400/20 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-1/2 -right-1/4 w-[800px] h-[800px] bg-purple-400/20 rounded-full blur-3xl"></div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 bg-white dark:bg-gray-800 border-y border-gray-100 dark:border-gray-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div className="p-4">
                            <p className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">+۲۰۰</p>
                            <p className="text-gray-600 dark:text-gray-400">دوره آموزشی</p>
                        </div>
                        <div className="p-4">
                            <p className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">+۱۰,۰۰۰</p>
                            <p className="text-gray-600 dark:text-gray-400">دانشجو فعال</p>
                        </div>
                        <div className="p-4">
                            <p className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">+۵۰</p>
                            <p className="text-gray-600 dark:text-gray-400">استاد مجرب</p>
                        </div>
                        <div className="p-4">
                            <p className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">۴.۸/۵</p>
                            <p className="text-gray-600 dark:text-gray-400">رضایت کاربران</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">چرا ما را انتخاب کنید؟</h2>
                        <p className="text-gray-600 dark:text-gray-400">ما بهترین تجربه یادگیری را برای شما فراهم می‌کنیم.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
                            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Users className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">اساتید خبره</h3>
                            <p className="text-gray-600 dark:text-gray-400">یادگیری از بهترین متخصصان صنعت با تجربه عملی.</p>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
                            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Clock className="w-8 h-8 text-green-600 dark:text-green-400" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">دسترسی همیشگی</h3>
                            <p className="text-gray-600 dark:text-gray-400">دسترسی نامحدود به محتوای دوره‌ها و بروزرسانی‌ها.</p>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
                            <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Award className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">گواهینامه معتبر</h3>
                            <p className="text-gray-600 dark:text-gray-400">دریافت مدرک پایان دوره برای ارتقای رزومه شغلی شما.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Courses Section */}
            <section className="py-20 bg-gray-100 dark:bg-gray-800/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">جدیدترین دوره‌ها</h2>
                            <p className="text-gray-600 dark:text-gray-400">دوره‌هایی که به تازگی منتشر شده‌اند.</p>
                        </div>
                        <Link href="/courses" className="hidden sm:inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold">
                            مشاهده همه دوره‌ها
                            <span className="mr-2">←</span>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredCourses.length > 0 ? (
                            featuredCourses.map((course) => (
                                <CourseCard key={course._id} course={course} />
                            ))
                        ) : (
                            <div className="col-span-full text-center py-10">
                                <p className="text-gray-500">در حال حاضر دوره‌ای جهت نمایش وجود ندارد.</p>
                            </div>
                        )}
                    </div>

                    <div className="mt-8 text-center sm:hidden">
                        <Link href="/courses" className="inline-block px-6 py-3 bg-white border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50">
                            مشاهده همه دوره‌ها
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <section className="py-20 bg-blue-600 text-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-6">آماده شروع یادگیری هستید؟</h2>
                    <p className="text-xl text-blue-100 mb-8">همین حالا ثبت نام کنید و به جمع هزاران دانشجوی موفق بپیوندید.</p>
                    <Link href="/auth/register" className="inline-block px-8 py-4 bg-white text-blue-600 font-bold rounded-xl shadow-lg hover:bg-gray-100 transition-colors">
                        عضویت رایگان
                    </Link>
                </div>
            </section>

        </main>
    )
}
