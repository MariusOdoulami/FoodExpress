import classicSmash from '../assets/dishes/classic-smash.jpg'
import pizzaMargherita from '../assets/dishes/pizza-margherita.jpg'
import saladeCesar from '../assets/dishes/salade-cesar.jpg'
import spicyCrispyChicken from '../assets/dishes/spicy-crispy-chicken.jpg'
import pizzaTruffe from '../assets/dishes/pizza-truffe.jpg'
import bowlSaumon from '../assets/dishes/bowl-saumon.jpg'

/**
 * Catalogue mock des plats (sera remplacé par l'API en Phase 4).
 * Les prix sont exprimés en FCFA (XOF), sans décimale.
 */
export const products = [
  {
    id: 1,
    slug: 'le-classic-smash',
    name: 'Le Classic Smash',
    description:
      'Double steak haché de bœuf, cheddar affiné, cornichons, oignons rouges et notre sauce secrète.',
    price: 9000,
    category: 'burgers',
    badge: 'Populaire',
    image: classicSmash,
    popular: true,
  },
  {
    id: 2,
    slug: 'pizza-margherita-authentique',
    name: 'Pizza Margherita Authentique',
    description:
      'Sauce tomate San Marzano, mozzarella fior di latte, basilic frais et huile d’olive vierge extra.',
    price: 9500,
    category: 'pizzas',
    badge: null,
    image: pizzaMargherita,
    popular: true,
  },
  {
    id: 3,
    slug: 'salade-cesar-poulet-croustillant',
    name: 'Salade César Poulet Croustillant',
    description:
      'Laitue romaine croquante, poulet croustillant, parmesan, croûtons et sauce César maison.',
    price: 9000,
    category: 'salades',
    badge: 'Nouveau',
    image: saladeCesar,
    popular: true,
  },
  {
    id: 4,
    slug: 'spicy-crispy-chicken',
    name: 'Spicy Crispy Chicken',
    description:
      'Poulet frit croustillant aux épices, salade de chou crémeuse, jalapeños et mayonnaise piquante.',
    price: 8500,
    category: 'burgers',
    badge: null,
    image: spicyCrispyChicken,
    popular: true,
  },
  {
    id: 5,
    slug: 'pizza-truffe-champignons',
    name: 'Pizza Truffe & Champignons',
    description:
      'Crème fraîche, mélange de champignons sauvages, mozzarella et huile de truffe.',
    price: 10500,
    category: 'pizzas',
    badge: 'Signature',
    image: pizzaTruffe,
    popular: true,
  },
  {
    id: 6,
    slug: 'bowl-saumon-fraicheur',
    name: 'Bowl Saumon Fraîcheur',
    description:
      'Riz vinaigré, saumon cru mariné, avocat, mangue, edamame et sauce ponzu.',
    price: 11000,
    category: 'salades',
    badge: null,
    image: bowlSaumon,
    popular: true,
  },
]

export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug)
}
