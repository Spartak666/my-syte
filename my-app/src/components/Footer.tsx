import Link from "next link";
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">☕</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Brew Haven</h3>
                <p className="text-gray-400 text-sm">Artisan Coffee</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Мы создаем идеальный кофе каждый день. 
              Используем только отборные сорта зерен и 
              ручную обработку для неповторимого вкуса.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Быстрые ссылки</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-amber-400 transition-colors">Главная</Link></li>
              <li><Link href="/menu" className="text-gray-400 hover:text-amber-400 transition-colors">Меню</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-amber-400 transition-colors">О нас</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-amber-400 transition-colors">Контакты</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Контакты</h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-start space-x-3">
                <span className="text-amber-400">📍</span>
                <span>ул. Кофейная, 15<br />Москва, Россия</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-amber-400">📞</span>
                <span>+7 (495) 123-45-67</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-amber-400">✉️</span>
                <span>hello@brewhaven.ru</span>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-amber-400">⏰</span>
                <span>Пн-Пт: 8:00 - 22:00<br />Сб-Вс: 9:00 - 23:00</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; 2024 Brew Haven. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}