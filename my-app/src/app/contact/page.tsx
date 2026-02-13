import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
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

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Контакты</h1>
          <p className="text-xl text-gray-700">
            Мы всегда рады видеть вас в нашем кофейне
          </p>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Информация</h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-amber-600 text-xl">📍</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Адрес</h3>
                      <p className="text-gray-600 mt-1">
                        ул. Кофейная, 15<br />
                        Москва, Россия, 123456
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-amber-600 text-xl">📞</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Телефон</h3>
                      <p className="text-gray-600 mt-1">+7 (495) 123-45-67</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-amber-600 text-xl">✉️</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Email</h3>
                      <p className="text-gray-600 mt-1">hello@brewhaven.ru</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-amber-600 text-xl">⏰</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Часы работы</h3>
                      <div className="text-gray-600 mt-1 space-y-1">
                        <p>Понедельник - Пятница: 8:00 - 22:00</p>
                        <p>Суббота - Воскресенье: 9:00 - 23:00</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Социальные сети</h3>
                <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center hover:bg-amber-200 transition-colors">
                    <span className="text-amber-600">📱</span>
                  </a>
                  <a href="#" className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center hover:bg-amber-200 transition-colors">
                    <span className="text-amber-600">📷</span>
                  </a>
                  <a href="#" className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center hover:bg-amber-200 transition-colors">
                    <span className="text-amber-600">📘</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Map Section */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Где нас найти</h2>
                <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-8 flex items-center justify-center min-h-96">
                  <div className="text-center">
                    <div className="text-6xl mb-4 opacity-30">🗺️</div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Карта проезда</h3>
                    <p className="text-gray-600 mb-6">
                      Наша кофейня расположена в самом сердце города, 
                      в нескольких минутах ходьбы от станции метро.
                    </p>
                    <div className="bg-white rounded-lg p-4 shadow-md">
                      <p className="text-sm text-gray-600 mb-2">Адрес на карте:</p>
                      <p className="font-mono text-sm text-gray-800">55.7522° N, 37.6156° E</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Directions */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Как добраться</h3>
                <div className="space-y-4 text-gray-600">
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">На метро</h4>
                    <p>Ближайшая станция: "Кофейная" (5 минут пешком)</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">На автобусе</h4>
                    <p>Остановки: "Кофейная ул." (маршруты 12, 45, 78)</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">На машине</h4>
                    <p>Парковка: бесплатная парковка на 20 мест</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-4">Готовы посетить нас?</h2>
          <p className="text-xl mb-8 opacity-90">
            Приходите к нам и насладитесь лучшим кофе в городе
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/menu"
              className="bg-white text-amber-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Посмотреть меню
            </Link>
            <Link 
              href="/about"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-amber-600 transition-colors"
            >
              Узнать о нас
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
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
    </div>
  );
}