import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";
import { AuthProvider } from "@/lib/auth/AuthContext";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.scss";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dekamond Assessment - Auth App",
  description: "Next.js authentication app with Iranian phone validation and dark mode support",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <AuthProvider>
          <div className="app-layout">
            <header className="app-header">
              <div className="container">
                <div className="header-content">
                  <div className="logo">
                    <h1>Dekamond Auth</h1>
                  </div>
                  <ThemeToggle />
                </div>
              </div>
            </header>

            <main className="app-main">{children}</main>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
