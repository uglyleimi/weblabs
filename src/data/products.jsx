import tea1 from '../image/tea1.png';
import tea2 from '../image/tea2.png';
import tea3 from '../image/tea3.png';
import kryzhga from '../image/kryzhga.png';

export const categories = [
  { id: 1, name: 'Зелений чай', count: 12, color: '#6B8F71' },
  { id: 2, name: 'Чорний чай', count: 9, color: '#6B8F71' },
  { id: 3, name: 'Улун', count: 7, color: '#6B8F71' },
  { id: 4, name: 'Посуд', count: 15, color: '#6B8F71' },
];

export const products = [
  { id: 1, title: 'Лунцзін, 100 г', category: 'Зелений чай', price: 320, color: '#fff', image: tea1 },
  { id: 2, title: 'Дянь Хун, 100 г', category: 'Чорний чай', price: 280, color: '#fff', image: tea2 },
  { id: 3, title: 'Те Гуань Інь, 100 г', category: 'Улун', price: 410, color: '#fff', image: tea3 },
  { id: 4, title: 'Гайвань 150 мл', category: 'Посуд', price: 540, color: '#4A6670', image: kryzhga },
  { id: 5, title: 'Сенча, 100 г', category: 'Зелений чай', price: 260, color: '#e8efe3' },
  { id: 6, title: 'Матча, 50 г', category: 'Зелений чай', price: 450, color: '#e8efe3' },
  { id: 7, title: 'Ерл Грей, 100 г', category: 'Чорний чай', price: 240, color: '#f3e6dc' },
  { id: 8, title: 'Ассам, 100 г', category: 'Чорний чай', price: 220, color: '#f3e6dc' },
  { id: 9, title: 'Да Хун Пао, 100 г', category: 'Улун', price: 520, color: '#efe9d8' },
  { id: 10, title: 'Молочний улун, 100 г', category: 'Улун', price: 390, color: '#efe9d8' },
  { id: 11, title: 'Чайник глиняний 300 мл', category: 'Посуд', price: 680, color: '#dfe6e8' },
  { id: 12, title: 'Чахай (глечик) 400 мл', category: 'Посуд', price: 350, color: '#dfe6e8' },
];

export const featured = products;