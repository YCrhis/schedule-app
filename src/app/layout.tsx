import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { UserProvider } from "@/providers/UserProvider";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Schedule App",
  description:
    "Organize appointments, discover available time slots, and keep your schedule under control.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <UserProvider>
        <body className="min-h-full flex flex-col">{children}
          <Toaster
            position="top-center"
            richColors
            theme="dark"
            closeButton
          />

        </body>
      </UserProvider>

    </html>
  );
}
