import type { Product } from '@/components/ProductCard'

export const CATEGORIES = [
  'Compressor',
  'Refrigerant',
  'Lubricants',
  'Fan Motors',
  'Thermostats',
  'Other Products',
] as const

export type Category = typeof CATEGORIES[number]

export const CATEGORY_SLUGS: Record<Category, string> = {
  'Compressor': 'compressor',
  'Refrigerant': 'refrigerant',
  'Lubricants': 'lubricants',
  'Fan Motors': 'fan-motors',
  'Thermostats': 'thermostats',
  'Other Products': 'other-products',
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
    id: 'p19',
    name: 'Huayi Cubigel NUT80NA R-290 Compressor',
    image: '/images/products/compressor/cubigel-nut80na.jpg',
    category: 'Compressor'
  },
  {
    id: 'p20',
    name: 'Huayi Cubigel GPT18RA R-134a Compressor',
    image: '/images/products/compressor/cubigel-gpt18ra.jpg',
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
    id: 'p21',
    name: 'AircoLube PAG 46 Lubricant (1L)',
    image: '/images/products/oil/pag46-1l.jpg',
    category: 'Lubricants'
  },
  {
    id: 'p22',
    name: 'AircoLube PAG 46 Lubricant (250ml)',
    image: '/images/products/oil/pag46-250ml.jpg',
    category: 'Lubricants'
  },
  {
    id: 'p23',
    name: 'AircoLube PAG 100 Lubricant (1L)',
    image: '/images/products/oil/pag100-1l.jpg',
    category: 'Lubricants'
  },
  {
    id: 'p24',
    name: 'AircoLube PAG 150 Lubricant (250ml)',
    image: '/images/products/oil/pag150-250ml.jpg',
    category: 'Lubricants'
  },
  {
    id: 'p25',
    name: 'Snow Leopard HFO-PAG 100HD Mobile AC Lubricant',
    image: '/images/products/oil/hfo-pag100hd.jpg',
    category: 'Lubricants'
  },
  {
    id: 'p26',
    name: 'Emkarate RL 32H Refrigeration Lubricant (1L)',
    image: '/images/products/oil/emkarate-rl32h.jpg',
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
  {
    id: 'p28',
    name: 'Genesso Refrigerant R-404A',
    image: '/images/products/ac-gas/r404a.jpg',
    category: 'Refrigerant'
  },
  {
    id: 'p27',
    name: 'Thermostat K50-P1125',
    image: '/images/products/thermostats/k50-p1125.jpg',
    category: 'Thermostats'
  },
  {
    id: 'p29',
    name: 'Value R32 Vacuum Pump',
    image: '/images/products/other-products/value-vacuum-pump.jpg',
    category: 'Other Products'
  },
]
