import { Be_Vietnam_Pro } from 'next/font/google';
import Navbar from '@/components/Navbar';
import './globals.css';

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-be-vietnam-pro',
});

export const metadata = {
  title: 'Cổng Học Tập & Tiện Ích Sinh Viên',
  description: 'Tin Đầu Ra DTU - Mr.Bin',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${beVietnamPro.className} ${beVietnamPro.variable}`}>
      <body className="bg-[#edeef2] text-neutral-900 min-h-screen selection:bg-[#b23b35] selection:text-white antialiased flex flex-col">
        <Navbar />
        <main className="flex-1 w-full pb-24 sm:pb-28">{children}</main>

        <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#e4e6ec]/95 backdrop-blur border-t border-neutral-300/80 px-2 sm:px-6 py-2">
          <div className="max-w-6xl mx-auto">
            <a
              href="https://zalo.me/0934304070"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Đăng ký Khóa Tin Khảo Sát Đầu Ra DTU 06/2027 - Tin Học Mr. Bin"
              className="block overflow-hidden rounded-xl shadow-sm"
            >
              <picture>
                <source media="(max-width: 639px)" srcSet="/images/banner-dtu-mobile.svg" />
                <img
                  src="/images/banner-dtu-desktop.svg"
                  alt="Khóa Tin Khảo Sát Đầu Ra DTU 06/2027 - Tin Học Mr. Bin"
                  className="w-full h-16 sm:h-20 object-cover block"
                />
              </picture>
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
