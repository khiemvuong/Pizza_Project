import { NavLink } from '@/types';

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export const SITE_NAME = 'LayerZ Pizza';
export const SITE_DESCRIPTION = 'Elevating the art of pizza making. Handcrafted with passion, baked to perfection.';

export const NAV_LINKS: NavLink[] = [
  { label: 'Gallery', href: '/' },
  { label: 'Menu', href: '/products' },
  { label: 'About', href: '/about' },
  { label: 'Events', href: '/events' },
];

export const DASHBOARD_NAV_LINKS: NavLink[] = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Orders', href: '/dashboard/orders' },
  { label: 'Products', href: '/dashboard/all-products' },
  { label: 'Categories', href: '/dashboard/categories' },
  { label: 'Users', href: '/dashboard/users' },
];

export const PIZZAS = [
  {
    id: 'p1',
    slug: 'truffle-symphony',
    name: 'Truffle Symphony',
    description: 'Black truffle cream, fior di latte, 24-month aged Parmigiano-Reggiano',
    priceBase: 280000,
    category: 'Signature',
    images: ['https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1000'],
    featured: true,
  },
  {
    id: 'p2',
    slug: 'margherita-classico',
    name: 'Margherita Classico',
    description: 'San Marzano tomato sauce, fresh mozzarella, basil, extra virgin olive oil',
    priceBase: 150000,
    category: 'Classic',
    images: ['https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800'],
    featured: true,
  },
  {
    id: 'p3',
    slug: 'diavola',
    name: 'Diavola',
    description: 'Spicy salami, chili honey, mozzarella, San Marzano sauce',
    priceBase: 190000,
    category: 'Spicy',
    images: ['https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800'],
    featured: true,
  },
  {
    id: 'p4',
    slug: 'quattro-formaggi',
    name: 'Quattro Formaggi',
    description: 'Gorgonzola, parmesan, mozzarella, ricotta, white base',
    priceBase: 220000,
    category: 'Classic',
    images: ['https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800'],
  },
  {
    id: 'p5',
    slug: 'prosciutto-e-rucola',
    name: 'Prosciutto e Rucola',
    description: 'Prosciutto di Parma, fresh arugula, shaved parmesan, cherry tomatoes',
    priceBase: 250000,
    category: 'Premium',
    images: ['https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&q=80&w=800'],
  },
  {
    id: 'p6',
    slug: 'burrata-dream',
    name: 'Burrata Dream',
    description: 'Whole fresh burrata, cherry tomatoes, pesto genovese, balsamic glaze',
    priceBase: 290000,
    category: 'Signature',
    images: ['https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800'],
  },
];

export const MOCK_ORDERS = [
  { id: '#ORD-001', type: 'Table 4', items: '2x Truffle Symphony, 1x Diavola', total: '750,000₫', status: 'Preparing' as const },
  { id: '#ORD-002', type: 'Online', items: '1x Margherita Classico (L)', total: '240,000₫', status: 'Delivering' as const },
  { id: '#ORD-003', type: 'Table 12', items: '1x Quattro Formaggi', total: '250,000₫', status: 'Completed' as const },
  { id: '#ORD-004', type: 'Online', items: '2x Burrata Dream', total: '580,000₫', status: 'Pending' as const },
  { id: '#ORD-005', type: 'Table 7', items: '1x Prosciutto e Rucola, 1x Truffle Symphony', total: '530,000₫', status: 'Preparing' as const },
];
