import "./globals.css";
import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Minimal Online Shop",
  description: "Simple online shop with NestJS and NextJS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-100 text-slate-900">
        <header className="bg-white shadow">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <div className="text-xl font-bold">Minimal Online Shop</div>
            <div className="flex gap-4 text-sm font-medium">
              <a href="/products" className="hover:text-blue-600">
                Products
              </a>
              <a href="/customers" className="hover:text-blue-600">
                Customers
              </a>
              <a href="/orders" className="hover:text-blue-600">
                Orders
              </a>
              <a href="/login" className="hover:text-blue-600">
                Login
              </a>
            </div>
          </nav>
        </header>
        <main className="mx-auto mt-6 max-w-5xl px-4">{children}</main>
      </body>
    </html>
  );
}
