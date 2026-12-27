import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Toaster } from "sonner";
import { AIChatWidget } from "@/components/ai-assistant/AIChatWidget";
export const metadata: Metadata = { title: "Bechedaw — Give good things a second life", description: "A trusted community marketplace for pre-owned goods." };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body><SiteHeader/><main>{children}</main><SiteFooter/><AIChatWidget/><Toaster richColors/></body></html>; }
