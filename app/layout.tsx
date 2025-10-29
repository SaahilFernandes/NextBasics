import { Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Mini Blog",
  description: "A mini blog website built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow container mx-auto p-4 md:p-8">
            {children}
          </main>
          <footer className="text-center p-4 bg-gray-100 border-t">
            <p>&copy; 2025 Mini Blog</p>
          </footer>
        </div>
      </body>
    </html>
  );
}