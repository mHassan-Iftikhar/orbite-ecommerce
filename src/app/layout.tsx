import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import { AuthProvider } from "@/components/auth";
import { CartProvider } from "@/components/cart";
import { CartDrawer } from "@/components/cart-drawer";
import { Chatbot } from "@/components/chatbot";
import { LangProvider } from "@/components/i18n";
import { Toaster } from "@/components/toast";
import "./globals.css";

const display = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const body = Inter({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "ORBITE — Shoes", template: "%s · ORBITE" },
  description: "Sneakers, bags, clothing and accessories, shot in mid-air.",
};

// Let the page run under Safari's floating toolbar on iPhone, so it fills the whole screen
export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#f3f3f3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full">
        <LangProvider>
          <Toaster>
            <AuthProvider>
              <CartProvider>
                {children}
                <CartDrawer />
                <Chatbot />
              </CartProvider>
            </AuthProvider>
          </Toaster>
        </LangProvider>
      </body>
    </html>
  );
}
