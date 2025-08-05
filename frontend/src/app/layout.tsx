import "./globals.css";
import { Inter } from "next/font/google";
import { ReactNode } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ClientToaster } from "@/components/ui/client-toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import QueryProvider from "@/components/QueryProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Thriftsy",
  description: "Eco-friendly thrifting platform",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <QueryProvider>
          <TooltipProvider>
            <ClientToaster />
            <Sonner />
            {children}
          </TooltipProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
