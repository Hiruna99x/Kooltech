import type { Product } from '@/components/ProductCard'

export const CATEGORIES = [
  'Compressor',
  'Refrigerant',
  'Lubricants',
  'Fan Motors',
  'Thermostats',
  // 'Other Products',
] as const

export type Category = typeof CATEGORIES[number]

export const CATEGORY_SLUGS: Record<Category, string> = {
  'Compressor': 'compressor',
  'Refrigerant': 'refrigerant',
  'Lubricants': 'lubricants',
  'Fan Motors': 'fan-motors',
  'Thermostats': 'thermostats',
  // 'Other Products': 'other-products',
}

export const products: Product[] = [
  // {
  //   id: 'p1',
  //   name: 'Copper AC Tubing Kit',
  //   image: 'https://images.unsplash.com/photo-1518314916381-77a37c2a49ae?q=80&w=1200&auto=format&fit=crop',
  //   category: 'Other Products'
  // },
  {
    id: 'p2',
    name: 'Refrigerant R-410A',
    image: '/images/products/ac-gas/r410a.jpg',
    category: 'Refrigerant'
  },
  {
    id: 'p3',
    name: 'Refrigeration Lubricants',
    image: '/images/products/oil/img_0305.png',
    category: 'Lubricants'
  },
  {
    id: 'p4',
    name: 'Huayi R-600a Compressor',
    image: '/images/products/compressor/img_0230.png',
    category: 'Compressor'
  },
  // {
  //   id: 'p5',
  //   name: 'Expansion Valve',
  //   image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop',
  //   category: 'Other Products'
  // },
  // {
  //   id: 'p6',
  //   name: 'Evaporator Coil',
  //   image: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?q=80&w=1200&auto=format&fit=crop',
  //   category: 'Other Products'
  // },
  {
    id: 'p7',
    name: 'Refrigerator Fan Motors',
    image: '/images/products/motors/img_0279.png',
    category: 'Fan Motors'
  },
  // {
  //   id: 'p8',
  //   name: 'Filter Drier',
  //   image: 'https://images.unsplash.com/photo-1633433321370-792a9d7da497?q=80&w=1200&auto=format&fit=crop',
  //   category: 'Other Products'
  // },
  // {
  //   id: 'p9',
  //   name: 'Capacitor 45/5 µF',
  //   image: 'https://images.unsplash.com/photo-1581093458791-9d09f90f1ea3?q=80&w=1200&auto=format&fit=crop',
  //   category: 'Other Products'
  // },
  {
    id: 'p10',
    name: 'Huayi R-134a Compressor',
    image: '/images/products/compressor/img_0269.png',
    category: 'Compressor'
  },
  {
    id: 'p11',
    name: 'Emkarate Lubricants',
    image: '/images/products/oil/img_0311.png',
    category: 'Lubricants'
  },
  {
    id: 'p18',
    name: 'PAG Mobile AC Lubricants',
    image: '/images/products/oil/pag.jpg',
    category: 'Lubricants'
  },
  {
    id: 'p12',
    name: 'Refrigerator Fan Motors',
    image: '/images/products/motors/img_0281.png',
    category: 'Fan Motors'
  },
  {
    id: 'p13',
    name: 'Refrigerator Fan Motors',
    image: '/images/products/motors/img_0288.png',
    category: 'Fan Motors'
  },
  {
    id: 'p14',
    name: 'Refrigerant R-134a',
    image: '/images/products/ac-gas/r134.jpg',
    category: 'Refrigerant'
  },
  {
    id: 'p15',
    name: 'Refrigerant R-22 ',
    image: '/images/products/ac-gas/r22.jpg',
    category: 'Refrigerant'
  },
  {
    id: 'p16',
    name: 'Refrigerant R-32',
    image: '/images/products/ac-gas/r32a.jpg',
    category: 'Refrigerant'
  },
  {
    id: 'p17',
    name: 'Refrigerant R-600a',
    image: '/images/products/ac-gas/r600.jpg',
    category: 'Refrigerant'
  },
]
