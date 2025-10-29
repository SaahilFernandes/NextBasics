import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-gray-800">
          Mini Blog
        </Link>
        <div className="flex space-x-4">
          <Link href="/" className="text-gray-600 hover:text-blue-500">
            Home
          </Link>
          <Link href="/about" className="text-gray-600 hover:text-blue-500">
            About
          </Link>
          <Link href="/contact" className="text-gray-600 hover:text-blue-500">
            Contact
          </Link>
          <Link href="/blog" className="text-gray-600 hover:text-blue-500">
            Blog
          </Link>
        </div>
      </nav>
    </header>
  );
}