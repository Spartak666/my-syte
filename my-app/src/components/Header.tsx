import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">☕</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Brew Haven</h1>
              <p className="text-xs text-gray-500">Artisan Coffee</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
              Главная
            </Link>
            <Link href="/menu" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
              Меню
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
              О нас
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
              Контакты
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}