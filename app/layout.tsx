import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "방승현의 포트폴리오",
  description: "프론트엔드 & 백엔드 경험을 가진 개발자 방승현의 포트폴리오입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="bg-slate-950 text-slate-100 antialiased">
        <div className="min-h-screen flex justify-center px-4">
          <main className="w-full max-w-3xl py-10 md:py-16">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
