import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers"; // Pastikan file providers.tsx ada di project Anda

// --- KONFIGURASI SEO (METADATA) ---
export const metadata: Metadata = {
  // Wajib: Fondasi URL untuk semua aset dan routing agar Google tidak bingung
  metadataBase: new URL("https://akbarwah.vercel.app"),

  // Judul di Tab Browser
  title: {
    default: "Akbar Wahyu Adi | HR Professional & Psychologist",
    template: "%s | Akbar Wahyu Adi",
  },
  
  // Deskripsi untuk Google Search
  description: "Portfolio of Akbar Wahyu Adi. An HR Professional and Psychologist based in Yogyakarta, specializing in Recruitment, Psychological Assessment, and People Development.",
  
  // Verifikasi Google Search Console
  verification: {
    google: "HMoRwMS8qnGYF6u1qZOT1qkYppGHsVTfbOAZDX5jv98",
  },
  
  // Kata Kunci untuk Google
  keywords: [
    "Akbar Wahyu Adi", 
    "HR Professional",
    "General Psychologist", 
    "Psikolog Jogja",
    "Recruitment Specialist", 
    "Tamtech International", 
    "Human Resources Yogyakarta", 
    "Talent Acquisition",
    "Psychological Assessment"
  ],

  // Penulis
  authors: [{ name: "Akbar Wahyu Adi" }],
  creator: "Akbar Wahyu Adi",

  // --- OPEN GRAPH (Tampilan saat share di WA/LinkedIn/FB) ---
  openGraph: {
    title: "Akbar Wahyu Adi | HR Professional & Psychologist",
    description: "Merging Psychological Insights with Strategic HR to build stronger teams. Available for Full-time, Freelance, and Projects.",
    url: "https://akbarwah.vercel.app", // Sudah disamakan dengan sitemap
    siteName: "Akbar Wahyu Adi Portfolio",
    images: [
      {
        url: "https://i.postimg.cc/RVCYBbpn/DSC07063-(4)-(1).jpg", 
        width: 1200,
        height: 630,
        alt: "Akbar Wahyu Adi Profile",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  // --- TWITTER CARD (Tampilan saat share di Twitter/X) ---
  twitter: {
    card: "summary_large_image",
    title: "Akbar Wahyu Adi | HR Professional & Psychologist",
    description: "Merging Psychological Insights with Strategic HR to build stronger teams.",
    images: ["https://i.postimg.cc/RVCYBbpn/DSC07063-(4)-(1).jpg"], 
  },
  
  // Agar bot Google bisa meng-index website
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}