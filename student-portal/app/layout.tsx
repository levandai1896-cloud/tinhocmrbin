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

        <div className="fixed bottom-0 inset-x-0 z-50 px-2.5 sm:px-6 pb-2.5 sm:pb-3 pointer-events-none">
          <div className="max-w-6xl mx-auto pointer-events-auto">
            <a
              href="https://zalo.me/0934304070"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Đăng ký Khóa Tin Khảo Sát Đầu Ra DTU 06/2027 - Tin Học Mr. Bin"
              className="block overflow-hidden rounded-xl sm:rounded-2xl shadow-[0_10px_30px_rgba(15,7,40,0.28)] border border-violet-300/35 bg-[#1e103b]"
            >
              <picture>
                <source media="(max-width: 639px)" srcSet="/images/banner-dtu-mobile.svg" />
                <img
                  src="/images/baner-dtu-desktop2.png"
                  alt="Khóa Tin Khảo Sát Đầu Ra DTU 06/2027 - Tin Học Mr. Bin"
                  className="w-full h-16 sm:h-20 md:h-24 object-cover object-center block"
                />
              </picture>
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
