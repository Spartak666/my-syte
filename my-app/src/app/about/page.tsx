import Link from "next/link";

export default function AboutPage() {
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
          <h1 className="text-5xl font-bold text-gray-900 mb-4">О нас</h1>
          <p className="text-xl text-gray-700">
            История любви к идеальному кофе
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Наша история</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Brew Haven появился на свет в 2019 году из простой идеи: 
                  создать место, где каждый может насладиться по-настоящему 
                  отличным кофе в уютной атмосфере.
                </p>
                <p>
                  Начав с небольшого помещения и старого кофейного аппарата, 
                  мы прошли долгий путь. Сегодня мы - команда профессионалов, 
                  которые искренне любят свое дело и стремятся к совершенству 
                  в каждой детали.
                </p>
                <p>
                  Наша страсть к кофе привела нас к тщательному отбору лучших 
                  сортов зерен со всего мира, изучению различных методов обработки 
                  и постоянному совершенствованию навыков бариста.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-8 flex items-center justify-center">
              <div className="text-8xl opacity-20">☕</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Наши ценности</h2>
            <p className="text-xl text-gray-600">Что делает нас особенными</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4 p-8 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">🌱</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Качество</h3>
              <p className="text-gray-600 leading-relaxed">
                Мы выбираем только лучшие сорта кофейных зерен, 
                выращенные в идеальных условиях. Каждая чашка - 
                результат тщательного отбора и ручной обработки.
              </p>
            </div>

            <div className="text-center space-y-4 p-8 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">❤️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Забота</h3>
              <p className="text-gray-600 leading-relaxed">
                Каждый бариста проходит регулярное обучение и 
                использует только профессиональное оборудование. 
                Мы готовим с любовью и вниманием к каждой детали.
              </p>
            </div>

            <div className="text-center space-y-4 p-8 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">🌍</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Ответственность</h3>
              <p className="text-gray-600 leading-relaxed">
                Мы заботимся о природе и людях. Используем 
                экологичную упаковку, поддерживаем фермеров 
                и стремимся к устойчивому развитию.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-8 flex items-center justify-center">
              <div className="text-8xl opacity-20">👨‍🍳</div>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Наш подход</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Мы верим, что идеальный кофе - это не просто напиток, 
                  а целое искусство. От выбора зерен до момента, когда вы 
                  делаете первый глоток, каждая деталь имеет значение.
                </p>
                <p>
                  Наши бариста - это не просто бариста, а настоящие 
                  мастера своего дела. Они знают каждый сорт зерен, 
                  понимают особенности обработки и умеют раскрыть 
                  лучшие качества каждого напитка.
                </p>
                <p>
                  Мы постоянно экспериментируем, изучаем новые методы 
                  приготовления и стремимся удивлять наших гостей 
                  чем-то новым и интересным.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-4">Присоединяйтесь к нашей кофейной семье</h2>
          <p className="text-xl mb-8 opacity-90">
            Приходите к нам и почувствуйте разницу, которую создает 
            настоящая любовь к кофе
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/menu"
              className="bg-white text-amber-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Посмотреть меню
            </Link>
            <Link 
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-amber-600 transition-colors"
            >
              Найти нас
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