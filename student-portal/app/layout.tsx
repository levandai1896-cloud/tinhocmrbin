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

        <div className="fixed bottom-0 inset-x-0 z-50">
          <a
            href="https://www.binstudydtu.com/khoa-hoc-tin/dot-12-2026"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Đăng ký Khóa Tin Khảo Sát Đầu Ra DTU 06/2027 - Tin Học Mr. Bin"
            className="block w-full bg-white banner-blink"
          >
            <picture>
              <source media="(max-width: 639px)" srcSet="/images/banner-dtu-mobile2.png" />
              <img
                src="/images/baner-dtu-desktop4.png"
                alt="Khóa Tin Khảo Sát Đầu Ra DTU 06/2027 - Tin Học Mr. Bin"
                className="w-full h-16 sm:h-20 md:h-24 object-contain object-bottom block"
              />
            </picture>
          </a>
        </div>
      </body>
    </html>
  );
}
