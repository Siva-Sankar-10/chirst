import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "ChurchConnect", description: "A multilingual digital home for church communities." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }