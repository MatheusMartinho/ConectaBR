import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { TRPCProvider } from "@/lib/trpc/Provider";
import { SessionProvider } from "@/components/providers/SessionProvider";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ConectaBR - Inteligência Empresarial Brasileira",
  description: "ChatGPT para dados públicos brasileiros",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <SessionProvider>
          <TRPCProvider>
            {children}
            <Toaster position="top-right" />
          </TRPCProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
