import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Box } from "@mui/material";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Campus Notifications",
  description: "Real-time updates for Placements, Events, and Results",
};

import ThemeRegistry from "@/theme/ThemeRegistry";
import { NotificationProvider } from "@/context/NotificationContext";
import Navbar from "@/components/Navbar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <ThemeRegistry>
          <NotificationProvider>
            <Navbar />
            <Box component="main" sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
              {children}
            </Box>
          </NotificationProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
