import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TaskProvider from "./components/TaskProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Management-Solution",
  description: "A simple, calm space to organize your tasks.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><TaskProvider>{children}</TaskProvider></body>
    </html>
  );
}

