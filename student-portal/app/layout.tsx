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
        <main className="flex-1 w-full">{children}</main>

        <footer className="w-full bg-[#e4e6ec] border-t border-neutral-300/80 px-3 sm:px-6 py-4">
          <div className="max-w-6xl mx-auto">
            <a
              href="https://zalo.me/0934304070"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Đăng ký Khóa Tin Khảo Sát Đầu Ra DTU 06/2027 - Tin Học Mr. Bin"
              className="block overflow-hidden rounded-xl sm:rounded-2xl shadow-sm transition-transform duration-200 hover:scale-[1.005]"
            >
              <picture>
                <source media="(max-width: 639px)" srcSet="/images/banner-dtu-mobile.svg" />
                <img
                  src="/images/banner-dtu-desktop.svg"
                  alt="Khóa Tin Khảo Sát Đầu Ra DTU 06/2027 - Tin Học Mr. Bin"
                  className="w-full h-auto block"
                />
              </picture>
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
