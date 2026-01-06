import { Vazirmatn } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import Navbar from '@/components/Navbar'

const vazirmatn = Vazirmatn({
    subsets: ['arabic', 'latin'],
    variable: '--font-vazirmatn',
    display: 'swap',
})

export const metadata = {
    title: 'پلتفرم آموزش آنلاین',
    description: 'سایت مدیریت و برگزاری دوره‌های آموزشی',
}

export default function RootLayout({ children }) {
    return (
        <html lang="fa" dir="rtl" className={vazirmatn.variable}>
            <body className={vazirmatn.className}>
                <Providers>
                    <Navbar />
                    {children}
                </Providers>
            </body>
        </html>
    )
}
