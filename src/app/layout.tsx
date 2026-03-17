import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatButtons from "@/components/FloatButtons";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CryptoVN - Tin Tức Crypto Tiếng Việt | Airdrop, Sự Kiện & Học Tập",
  description:
    "Nền tảng crypto tiếng Việt toàn diện. Đọc tin tức mới nhất, theo dõi airdrop, khám phá sự kiện và học về blockchain, DeFi, NFT.",
  keywords: "tiền điện tử, bitcoin, ethereum, tin tức crypto, airdrop, DeFi, blockchain, NFT, tiếng Việt",
  openGraph: {
    title: "CryptoVN",
    description: "Tin tức crypto tiếng Việt toàn diện",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: cần vì anti-flash script thêm class 'dark' trước React hydrate
    <html lang="vi" suppressHydrationWarning
          className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        {/* Script chạy trước React để áp dụng theme ngay, tránh flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                try {
                  var t = localStorage.getItem('cryptovn-theme');
                  if (t === 'light') {
                    document.documentElement.classList.remove('dark');
                  } else {
                    // Mặc định dark mode
                    document.documentElement.classList.add('dark');
                  }
                } catch(e){
                  document.documentElement.classList.add('dark');
                }
              })()
            `,
          }}
        />
      </head>
      <body className={`antialiased ${inter.className}`}>
        <ThemeProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "var(--card-bg)",
                color: "var(--text-main)",
                border: "1px solid var(--card-border)",
              },
            }}
          />
          <Navbar />
          <main className="min-h-screen pt-16">{children}</main>
          <Footer />
          <FloatButtons />
        </ThemeProvider>
      </body>
    </html>
  );
}
