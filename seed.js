const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://localhost:27017/next-lms';

const CourseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    duration: { type: String, required: true },
    image: { type: String, default: '/images/course-placeholder.jpg' },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

const Course = mongoose.models.Course || mongoose.model('Course', CourseSchema);

const courses = [
    {
        title: 'آموزش مقدماتی تا پیشرفته React',
        description: 'در این دوره جامع، کتابخانه محبوب React را از صفر تا صد یاد خواهید گرفت. شامل هوک‌ها، مدیریت state و پروژه عملی.',
        price: 1500000,
        duration: '۲۵ ساعت',
        image: '/images/coding.png'
    },
    {
        title: 'دوره جامع Node.js و Express',
        description: 'ساخت APIهای قدرتمند و مقیاس‌پذیر با Node.js. آموزش احراز هویت، کار با دیتابیس و امنیت.',
        price: 1200000,
        duration: '۲۰ ساعت',
        image: '/images/coding.png'
    },
    {
        title: 'طراحی رابط کاربری با Figma',
        description: 'یادگیری اصول طراحی رابط کاربری (UI) و تجربه کاربری (UX) با نرم‌افزار فیگما. مناسب برای طراحان وب.',
        price: 800000,
        duration: '۱۵ ساعت',
        image: '/images/design.png'
    },
    {
        title: 'هوش مصنوعی برای برنامه‌نویسان',
        description: 'استفاده از ابزارهای هوش مصنوعی مانند ChatGPT و Copilot برای افزایش بهره‌وری در کدنویسی.',
        price: 950000,
        duration: '۱۲ ساعت',
        image: '/images/ai.png'
    },
    {
        title: 'آموزش جامع Python برای علم داده',
        description: 'یادگیری زبان پایتون و کتابخانه‌های محبوب Pandas, NumPy و Matplotlib برای تحلیل داده‌ها.',
        price: 1800000,
        duration: '۳۰ ساعت',
        image: '/images/ai.png'
    },
    {
        title: 'دیجیتال مارکتینگ ۲۰۲۴',
        description: 'تسلط بر استراتژی‌های بازاریابی دیجیتال، سئو، گوگل ادز و بازاریابی شبکه‌های اجتماعی.',
        price: 2000000,
        duration: '۴۰ ساعت',
        image: '/images/marketing.png'
    },
    {
        title: 'آموزش امنیت سایبری و هک اخلاقی',
        description: 'آشنایی با اصول امنیت شبکه، تست نفوذ و روش‌های مقابله با حملات سایبری.',
        price: 2500000,
        duration: '۳۵ ساعت',
        image: '/images/security.png'
    },
    {
        title: 'برنامه‌نویسی اندروید با Kotlin',
        description: 'ساخت اپلیکیشن‌های موبایل حرفه‌ای برای سیستم عامل اندروید با زبان مدرن کاتلین.',
        price: 1600000,
        duration: '۲۸ ساعت',
        image: '/images/coding.png'
    },
    {
        title: 'آموزش DevOps و Docker',
        description: 'یادگیری اصول DevOps، کانتینرسازی با Docker و ارکستراسیون با Kubernetes.',
        price: 2200000,
        duration: '۳۲ ساعت',
        image: '/images/security.png'
    },
    {
        title: 'آموزش عکاسی و ویرایش تصاویر',
        description: 'اصول عکاسی حرفه‌ای، نورپردازی و ویرایش تصاویر با فتوشاپ و لایت‌روم.',
        price: 900000,
        duration: '۱۸ ساعت',
        image: '/images/design.png'
    },
    {
        title: 'مدیریت محصول (Product Management)',
        description: 'یادگیری مهارت‌های لازم برای مدیریت چرخه عمر محصول، از ایده تا عرضه به بازار.',
        price: 1400000,
        duration: '۲۲ ساعت',
        image: '/images/marketing.png'
    },
    {
        title: 'آموزش فتوشاپ ۲۰۲۴',
        description: 'تسلط کامل بر نرم‌افزار فتوشاپ برای طراحی گرافیک، روتوش عکس و خلق آثار هنری.',
        price: 750000,
        duration: '۱۴ ساعت',
        image: '/images/design.png'
    }
];

async function seed() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        // Clear existing courses
        await Course.deleteMany({});
        console.log('Cleared existing courses');

        // Insert new courses
        await Course.insertMany(courses);
        console.log('Inserted courses');

        console.log('Seeding completed');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

seed();
