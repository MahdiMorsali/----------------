# پلتفرم آموزش آنلاین (LMS)

سایت مدیریت و برگزاری دوره‌های آموزشی، پیاده‌سازی شده با Next.js 14, MongoDB و Tailwind CSS.

## ویژگی‌ها

- **احراز هویت**: ثبت نام و ورود کاربران با JWT.
- **پنل مدیریت**: مدیریت دوره‌ها (افزودن، حذف، ویرایش).
- **مشاهده دوره‌ها**: لیست دوره‌ها و جزئیات هر دوره.
- **ثبت نام**: امکان ثبت نام کاربران در دوره‌ها.
- **داشبورد کاربر**: مشاهده دوره‌های ثبت نام شده.
- **طراحی ریسپانسیو**: سازگار با موبایل و دسکتاپ.
- **حالت تاریک**: پشتیبانی از Dark Mode (سیستمی/دستی).

## تکنولوژی‌های استفاده شده

- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS
- **Backend**: Next.js API Routes, Mongoose (MongoDB)
- **Auth**: JWT (HttpOnly Cookies), bcryptjs
- **Font**: Vazirmatn

## نصب و راه اندازی

1. **کلون کردن پروژه:**
   ```bash
   git clone <repository-url>
   cd course-site
   ```

2. **نصب وابستگی‌ها:**
   ```bash
   npm install
   ```

3. **تنظیم متغیرهای محیطی:**
   یک فایل `.env.local` در ریشه پروژه بسازید و مقادیر زیر را در آن قرار دهید:
   ```env
   MONGODB_URI=mongodb://localhost:27017/next-lms
   JWT_SECRET=your-secure-secret-key
   ```

4. **اجرای برنامه:**
   ```bash
   npm run dev
   ```
   سایت در آدرس `http://localhost:3000` در دسترس خواهد بود.

## ساختار پروژه

- `src/app`: صفحات و API Route ها.
- `src/components`: کامپوننت‌های رابط کاربری.
- `src/lib`: ابزارهای کمکی (مانند اتصال دیتابیس).
- `src/models`: مدل‌های Mongoose.

## توسعه دهنده

طراحی و پیاده‌سازی شده توسط تیم توسعه.
