import type { Metadata } from "next";
import { Fredoka, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/src/components/common/Header";
import Footer from "@/src/components/common/Footer";
import ScrollAnimator from "@/src/components/common/ScrollAnimator";
import FloatingActions from "@/src/components/common/FloatingActions";
import CrayonCursor from "@/src/components/common/CrayonCursor";
import Preloader from "@/src/components/common/Preloader";
import TourModal from "@/src/components/common/TourModal";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "IVAA Early Years",
  description: "Where Little Wings Take Flight.",
  icons: {
    icon: "/images/logo/logo.png",
    shortcut: "/images/logo/logo.png",
    apple: "/images/logo/logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${poppins.variable} h-full antialiased`}
    >
      <body id="top" className="theme-light min-h-full flex flex-col bg-paper text-[#3D4540] font-sans">
        <Preloader />
        <Header />
        <main className="flex-1 overflow-x-clip">{children}</main>
        <Footer />
        <FloatingActions />
        <ScrollAnimator />
        <CrayonCursor />
        <TourModal />
      </body>
    </html>
  );
}
