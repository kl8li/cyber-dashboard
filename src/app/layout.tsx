import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { Toaster } from "react-hot-toast";
import { Cairo } from "next/font/google";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "منصة القيادة والتحكم | مركز إدارة الأزمات والطوارئ",
  description: "نظام إدارة الأزمات والطوارئ - محافظة حفر الباطن",
  icons: {
    icon: "/images/site/logo.png",
    apple: "/images/site/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`min-h-screen cyber-gradient antialiased ${cairo.className}`}>
        <Providers>
          {children}
          <Toaster
            position="top-left"
            toastOptions={{
              duration: 4000,
              style: {
                background: "#ffffff",
                color: "#111827",
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                fontFamily: "'Cairo', 'Inter', sans-serif",
              },
              success: {
                iconTheme: { primary: "#22c55e", secondary: "#ffffff" },
              },
              error: {
                iconTheme: { primary: "#ef4444", secondary: "#ffffff" },
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
