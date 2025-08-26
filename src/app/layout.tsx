import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Menubar from "./components/menubar/menubar";
import Topbar from "./components/topbar/topbar";
import AuthInitializer from "./components/AuthInitializer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SWPU-CLOUD",
  description: "SWPU-CLOUD",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthInitializer />
        <Topbar />
        <div className="flex h-screen">
          <Menubar />
          <div className="flex-1 flex flex-col min-h-0">
            <div className="flex-1 p-1 overflow-hidden">
              <div className="bg-gray-100 h-full rounded-lg overflow-auto">
                {children}
              </div>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
