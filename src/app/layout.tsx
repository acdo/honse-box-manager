import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Uma / build ledger", description: "A local catalog of Umamusume builds" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }