import { Product } from './types';

// NOTE IMPORTANTE : 
// Pour que ces images s'affichent, le dossier "images" doit se trouver 
// DANS le dossier "public" à la racine du projet.
// Structure : public/images/mangue.jpg

export const HERO_IMAGE = '/images/bg_produit.jpg'; // Assurez-vous d'avoir cette image ou changez le nom

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Élixir Mangue',
    scent: 'Mangue',
    description: 'Une huile nourrissante à l\'essence exotique de mangue. Hydrate en profondeur pour une barbe soyeuse.',
    price: 19.99,
    image: '/images/mangue.jpg',
    volume: '30ml'
  },
  {
    id: '2',
    name: 'Élixir Pamplemousse',
    scent: 'Pamplemousse',
    description: 'Vitalité et fraîcheur. L\'huile essentielle de pamplemousse tonifie le poil et rafraîchit la peau.',
    price: 19.99,
    image: '/images/pamplemous.jpeg',
    volume: '30ml'
  },
  {
    id: '3',
    name: 'Élixir Romarin',
    scent: 'Romarin',
    description: 'La force de la nature. Stimule la pousse et fortifie la barbe avec un parfum herbacé authentique.',
    price: 19.99,
    image: '/images/romarain.jpeg',
    volume: '30ml'
  }
];

export const NAV_LINKS = [
  { name: 'Accueil', href: '#home' },
  { name: 'Collection', href: '#shop' },
  { name: 'Savoir-Faire', href: '#about' },
  { name: 'Contact', href: '#contact' },
];