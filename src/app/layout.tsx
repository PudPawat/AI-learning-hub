import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { NavBar } from "@/components/NavBar";
import "./globals.css";

const APPIER_SDK_SRC =
  "https://cdn-prd-gcp-jp0.aiqua.io/qgraph.54f567e3ef89096a7b68.js";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Learning Hub",
  description: "Interactive, animated explanations of ML/AI concepts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-white">
        <Script id="appier-aiqua-sdk" strategy="afterInteractive">
          {`
            !function(q,g,r,a,p,h,js) {
              q.appier=q.qg;
              if(q.qg)return;
              js=q.appier=q.qg=function() {
                js.callmethod ? js.callmethod.call(js, arguments) : js.queue.push(arguments);
              };
              js.queue=[];
              p=g.createElement(r);p.async=!0;p.src=a;h=g.getElementsByTagName(r)[0];
              h.parentNode.insertBefore(p,h);
            } (window,document,'script','${APPIER_SDK_SRC}');
          `}
        </Script>
        <NavBar />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
