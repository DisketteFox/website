import type { Metadata } from "next";
import { Geist } from "next/font/google";
import SiteFooter from "./components/site-footer";
import SiteHeader from "./components/site-header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DisketteFox portfolio",
  description: "A personal portfolio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body>
        <SiteHeader />
        <div className="site-shell">
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
