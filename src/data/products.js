import classicSmash from '../assets/dishes/classic-smash.jpg'
import pizzaMargherita from '../assets/dishes/pizza-margherita.jpg'
import saladeCesar from '../assets/dishes/salade-cesar.jpg'
import spicyCrispyChicken from '../assets/dishes/spicy-crispy-chicken.jpg'
import pizzaTruffe from '../assets/dishes/pizza-truffe.jpg'
import bowlSaumon from '../assets/dishes/bowl-saumon.jpg'
import doubleCheeseDeluxe from '../assets/dishes/double-cheese-deluxe.jpg'
import chickenGrilledBurger from '../assets/dishes/chicken-grilled-burger.jpg'
import pizzaQuatreFromages from '../assets/dishes/pizza-quatre-fromages.jpg'
import pizzaReine from '../assets/dishes/pizza-reine.jpg'
import buddhaBowl from '../assets/dishes/buddha-bowl.jpg'
import saladeChevreChaud from '../assets/dishes/salade-chevre-chaud.jpg'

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
  {
    id: 7,
    slug: 'double-cheese-deluxe',
    name: 'Double Cheese Deluxe',
    description:
      'Double steak de bœuf, double cheddar fondu, bacon croustillant, oignons caramélisés et sauce barbecue fumée.',
    price: 10000,
    category: 'burgers',
    badge: 'Populaire',
    image: doubleCheeseDeluxe,
    popular: true,
  },
  {
    id: 8,
    slug: 'burger-poulet-grille',
    name: 'Burger Poulet Grillé',
    description:
      'Filet de poulet grillé mariné, avocat, tomates fraîches, roquette et sauce yaourt-citron.',
    price: 8000,
    category: 'burgers',
    badge: 'Nouveau',
    image: chickenGrilledBurger,
    popular: false,
  },
  {
    id: 9,
    slug: 'pizza-quatre-fromages',
    name: 'Pizza Quatre Fromages',
    description:
      'Mozzarella, gorgonzola, parmesan et chèvre frais sur un lit de crème d’ail rôti.',
    price: 11000,
    category: 'pizzas',
    badge: 'Signature',
    image: pizzaQuatreFromages,
    popular: true,
  },
  {
    id: 10,
    slug: 'pizza-reine',
    name: 'Pizza Reine',
    description:
      'Sauce tomate maison, jambon supérieur, champignons de Paris, mozzarella et olives noires.',
    price: 9500,
    category: 'pizzas',
    badge: null,
    image: pizzaReine,
    popular: false,
  },
  {
    id: 11,
    slug: 'buddha-bowl-vegetarien',
    name: 'Buddha Bowl Végétarien',
    description:
      'Quinoa, pois chiches rôtis aux épices douces, avocat, légumes croquants et sauce tahini-citron.',
    price: 9500,
    category: 'salades',
    badge: 'Nouveau',
    image: buddhaBowl,
    popular: false,
  },
  {
    id: 12,
    slug: 'salade-chevre-chaud-miel',
    name: 'Salade Chèvre Chaud & Miel',
    description:
      'Mesclun, toasts de chèvre chaud, noix torréfiées, poires fondantes et vinaigrette au miel.',
    price: 9000,
    category: 'salades',
    badge: null,
    image: saladeChevreChaud,
    popular: false,
  },
]

export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug)
}

export function getRelatedProducts(product, limit = 3) {
  if (!product) return []
  return products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, limit)
}
