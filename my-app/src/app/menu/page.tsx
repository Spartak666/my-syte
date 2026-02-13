import Link from "next/link";

// Mock data for menu items
const menuItems = [
  {
    id: 'espresso',
    name: 'Эспрессо',
    description: 'Классический итальянский эспрессо с насыщенным вкусом и ароматом',
    price: 300,
    category: 'coffee',
    image: '/images/espresso.jpg'
  },
  {
    id: 'latte',
    name: 'Латте',
    description: 'Нежный напиток из эспрессо и вспененного молока',
    price: 350,
    category: 'coffee',
    image: '/images/latte.jpg'
  },
  {
    id: 'cappuccino',
    name: 'Капучино',
    description: 'Традиционный итальянский напиток с густой молочной пеной',
    price: 320,
    category: 'coffee',
    image: '/images/cappuccino.jpg'
  },
  {
    id: 'americano',
    name: 'Американо',
    description: 'Эспрессо с добавлением горячей воды, мягкий и ароматный',
    price: 280,
    category: 'coffee',
    image: '/images/americano.jpg'
  },
  {
    id: 'green-tea',
    name: 'Зеленый чай',
    description: 'Особый сорт зеленого чая с тонким ароматом и свежим вкусом',
    price: 200,
    category: 'tea',
    image: '/images/green-tea.jpg'
  },
  {
    id: 'black-tea',
    name: 'Черный чай',
    description: 'Классический черный чай с насыщенным вкусом и ароматом',
    price: 180,
    category: 'tea',
    image: '/images/black-tea.jpg'
  },
  {
    id: 'croissant',
    name: 'Круассан',
    description: 'Свежий круассан с маслянистой текстурой и хрустящей корочкой',
    price: 120,
    category: 'dessert',
    image: '/images/croissant.jpg'
  },
  {
    id: 'cheesecake',
    name: 'Чизкейк',
    description: 'Нежный нью-йоркский чизкейк с ванильным вкусом',
    price: 180,
    category: 'dessert',
    image: '/images/cheesecake.jpg'
  },
  {
    id: 'sandwich',
    name: 'Сэндвич',
    description: 'Свежий сэндвич с ветчиной, сыром и овощами',
    price: 250,
    category: 'food',
    image: '/images/sandwich.jpg'
  },
  {
    id: 'salad',
    name: 'Салат',
    description: 'Свежий салат с овощами, курицей и домашним соусом',
    price: 280,
    category: 'food',
    image: '/images/salad.jpg'
  }
];

export default function MenuPage() {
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
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Наше меню</h1>
          <p className="text-xl text-gray-700">
            Отборные сорта кофе, свежая выпечка и домашние десерты
          </p>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="aspect-square bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
                  <div className="text-6xl opacity-20">{item.category === 'coffee' ? '☕' : item.category === 'tea' ? '🍵' : item.category === 'dessert' ? '🍰' : '🥪'}</div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                    <span className="text-2xl font-bold text-amber-600">{item.price} ₽</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <Link 
                    href={`/menu/${item.id}`}
                    className="w-full bg-amber-600 text-white py-2 px-4 rounded-full font-semibold hover:bg-amber-700 transition-colors text-center block"
                  >
                    Подробнее
                  </Link>
                </div>
              </div>
            ))}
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