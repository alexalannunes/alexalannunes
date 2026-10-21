import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import banner from "../../public/banner.png";
import "./globals.css";
import Script from "next/script";
import { cn } from "@/lib/utils";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Alex Alan Nunes | Desenvolvedor Web",
    template: "%s | Alex Alan Nunes",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "profile",
    title: "Alex Alan Nunes | Desenvolvedor Web",
    description: SITE_DESCRIPTION,
    images: [
      {
        url: banner.src,
        width: banner.width,
        height: banner.height,
      },
      {
        url: "/alexalannunes.jpg",
        width: 800,
        height: 800,
        alt: "Alex Alan Nunes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Alan Nunes | Desenvolvedor Web",
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  other: {
    "google-site-verification": "Vnht8PbV56vUqh0YJU6J-XFIMkV8ddx6jltej9uGsXo",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={cn("font-sans", geist.variable)}
      suppressHydrationWarning
    >
      <body className={inter.className}>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <Script
          id="gtag_src"
          strategy="beforeInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-69JW2S14P2"
        />
        <Script
          id="gtag_init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-69JW2S14P2');
          `,
          }}
        />
        {children}
      </body>
    </html>
  );
}
