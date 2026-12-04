import type React from "react";
import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import "./portfolio-chapters.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";
import { CookiePreferencesProvider } from "@/components/cookie-preferences";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Neno Canuto | Página Principal",
  description: "Portfólio profissional de desenvolvedor fullstack",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={spaceGrotesk.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          value={{ light: "light", dark: "dark", system: "light" }}
          disableTransitionOnChange={false}
        >
          <CookiePreferencesProvider>
            <Navbar />
            {children}
            <Footer />
          </CookiePreferencesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
