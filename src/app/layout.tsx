import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

export const viewport: Viewport = {
  width: 1280,
  initialScale: undefined,
};

export const metadata: Metadata = {
  title: {
    default: "BEYOND EARTH – The Future of Space Textiles",
    template: "%s | BEYOND EARTH",
  },
  description:
    "An interactive research and virtual learning platform exploring advanced textile materials, functional surface coatings, and protective spacesuit engineering.",
  icons: {
    icon: "/images/logo.jpg",
    apple: "/images/logo.jpg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${hindSiliguri.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050B18] text-[#F1F5F9] space-grid-bg selection:bg-[#22D3EE]/30 selection:text-[#F1F5F9]">
        <SmoothScrollProvider>
          <Navbar />
          <MotionProvider>
            <main className="flex-1">{children}</main>
          </MotionProvider>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
