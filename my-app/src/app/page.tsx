import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">☕</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Brew Haven</h1>
                <p className="text-xs text-gray-500">Artisan Coffee</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="/" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Главная
              </a>
              <a href="/menu" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Меню
              </a>
              <a href="/about" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                О нас
              </a>
              <a href="/contact" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Контакты
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Искусство <span className="text-amber-600">кофе</span> совершенствуется
                </h1>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Каждая чашка - это история, рассказанная ароматом и вкусом. 
                  Мы выбираем лучшие сорта зерен и готовим с любовью, 
                  чтобы вы наслаждались каждым глотком.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="/menu"
                  className="bg-amber-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-amber-700 transition-all transform hover:scale-105 shadow-lg"
                >
                  Посмотреть меню
                </a>
                <a 
                  href="/about"
                  className="border-2 border-amber-600 text-amber-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-amber-600 hover:text-white transition-all"
                >
                  О нас
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-amber-200">
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-600">1000+</div>
                  <div className="text-sm text-gray-600">довольных клиентов</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-600">15+</div>
                  <div className="text-sm text-gray-600">сортов кофе</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-600">5 лет</div>
                  <div className="text-sm text-gray-600">на рынке</div>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="relative bg-white rounded-2xl shadow-2xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg p-6">
                    <div className="text-4xl mb-2">☕</div>
                    <div className="font-semibold text-gray-800">Эспрессо</div>
                    <div className="text-sm text-gray-600 mt-1">300 ₽</div>
                  </div>
                  <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg p-6">
                    <div className="text-4xl mb-2">🧋</div>
                    <div className="font-semibold text-gray-800">Латте</div>
                    <div className="text-sm text-gray-600 mt-1">350 ₽</div>
                  </div>
                  <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg p-6">
                    <div className="text-4xl mb-2">🥐</div>
                    <div className="font-semibold text-gray-800">Круассан</div>
                    <div className="text-sm text-gray-600 mt-1">120 ₽</div>
                  </div>
                  <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg p-6">
                    <div className="text-4xl mb-2">🍰</div>
                    <div className="font-semibold text-gray-800">Чизкейк</div>
                    <div className="text-sm text-gray-600 mt-1">180 ₽</div>
                  </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-amber-200 rounded-full opacity-50"></div>
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-orange-200 rounded-full opacity-50"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Почему выбирают нас?</h2>
            <p className="text-xl text-gray-600">Мы создаем идеальный кофе каждый день</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4 p-8 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">🌱</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Экологично</h3>
              <p className="text-gray-600 leading-relaxed">
                Используем только сертифицированные зерна, выращенные 
                с заботой о природе и людях
              </p>
            </div>

            <div className="text-center space-y-4 p-8 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">👨‍🍳</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Профессионально</h3>
              <p className="text-gray-600 leading-relaxed">
                Наши бариста проходят регулярное обучение и используют 
                только профессиональное оборудование
              </p>
            </div>

            <div className="text-center space-y-4 p-8 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">❤️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">С любовью</h3>
              <p className="text-gray-600 leading-relaxed">
                Каждая чашка готовится с любовью и вниманием к деталям, 
                чтобы вы получили удовольствие
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-4">Готовы попробовать лучший кофе в городе?</h2>
          <p className="text-xl mb-8 opacity-90">
            Приходите к нам и почувствуйте разницу, которую создает 
            настоящая любовь к кофе
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/menu"
              className="bg-white text-amber-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Заказать сейчас
            </a>
            <a 
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-amber-600 transition-colors"
            >
              Найти нас
            </a>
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
                <li><a href="/" className="text-gray-400 hover:text-amber-400 transition-colors">Главная</a></li>
                <li><a href="/menu" className="text-gray-400 hover:text-amber-400 transition-colors">Меню</a></li>
                <li><a href="/about" className="text-gray-400 hover:text-amber-400 transition-colors">О нас</a></li>
                <li><a href="/contact" className="text-gray-400 hover:text-amber-400 transition-colors">Контакты</a></li>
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