import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import "./globals.css";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full flex flex-col">
        <Header />

        <div className="flex flex-1 min-h-0">
          <Sidebar />
          <main className="bg-gray-50 dark:bg-gray-900 flex-1 overflow-auto">
            {children}
          </main>
        </div>
      </body>
    </html>

  );
}
