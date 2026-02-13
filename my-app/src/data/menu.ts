export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'coffee' | 'tea' | 'dessert' | 'food';
  image: string;
}

export const menuData: MenuItem[] = [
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

export const getMenuItemById = (id: string): MenuItem | undefined => {
  return menuData.find(item => item.id === id);
};

export const getMenuItemsByCategory = (category: MenuItem['category']): MenuItem[] => {
  return menuData.filter(item => item.category === category);
};