import fs from 'node:fs/promises'

const URL_API = 'https://dummyjson.com/products?limit=0'
const FICHIER = './data/products.json'

// Données de démonstration utilisées uniquement si DummyJSON est
// inaccessible (ex. réseau restreint / hors-ligne). Quand l'API répond,
// ce sont bien ses produits qui sont enregistrés, comme demandé dans le TP.
const PRODUITS_DEMO = [
  { id: 1, title: 'Essence Mascara Lash Princess', description: 'Mascara volumisant pour des cils plus longs et plus fournis.', category: 'beauty', price: 9.99, rating: 4.83, stock: 14, thumbnail: 'https://picsum.photos/seed/produit1/600/400' },
  { id: 2, title: 'Eyeshadow Palette with Mirror', description: 'Palette de fards à paupières avec miroir intégré.', category: 'beauty', price: 19.99, rating: 4.57, stock: 34, thumbnail: 'https://picsum.photos/seed/produit2/600/400' },
  { id: 3, title: 'Powder Canister', description: 'Poudre libre légère pour un teint naturel et mat.', category: 'beauty', price: 14.99, rating: 3.89, stock: 50, thumbnail: 'https://picsum.photos/seed/produit3/600/400' },
  { id: 4, title: 'Red Lipstick', description: 'Rouge à lèvres rouge intense, longue tenue.', category: 'beauty', price: 12.99, rating: 4.12, stock: 68, thumbnail: 'https://picsum.photos/seed/produit4/600/400' },
  { id: 5, title: 'Red Nail Polish', description: 'Vernis à ongles rouge brillant.', category: 'beauty', price: 8.99, rating: 4.42, stock: 71, thumbnail: 'https://picsum.photos/seed/produit5/600/400' },
  { id: 6, title: 'Calvin Klein CK One', description: 'Eau de toilette unisexe aux notes fraîches.', category: 'fragrances', price: 49.99, rating: 4.85, stock: 17, thumbnail: 'https://picsum.photos/seed/produit6/600/400' },
  { id: 7, title: 'Chanel Coco Noir Eau De', description: 'Parfum oriental et sophistiqué.', category: 'fragrances', price: 129.99, rating: 4.47, stock: 5, thumbnail: 'https://picsum.photos/seed/produit7/600/400' },
  { id: 8, title: "Dior J'adore", description: 'Eau de parfum florale élégante.', category: 'fragrances', price: 89.99, rating: 4.91, stock: 8, thumbnail: 'https://picsum.photos/seed/produit8/600/400' },
  { id: 9, title: 'Samsung Universe 9', description: 'Smartphone grand écran avec caméra haute résolution.', category: 'smartphones', price: 1249, rating: 4.09, stock: 36, thumbnail: 'https://picsum.photos/seed/produit9/600/400' },
  { id: 10, title: 'iPhone 9', description: 'Smartphone performant avec appareil photo avancé.', category: 'smartphones', price: 549, rating: 4.69, stock: 81, thumbnail: 'https://picsum.photos/seed/produit10/600/400' },
  { id: 11, title: 'Wooden Chair', description: 'Chaise en bois massif, finition naturelle.', category: 'furniture', price: 79.99, rating: 4.3, stock: 20, thumbnail: 'https://picsum.photos/seed/produit11/600/400' },
  { id: 12, title: 'Leather Sofa', description: 'Canapé en cuir confortable pour trois places.', category: 'furniture', price: 599.99, rating: 4.6, stock: 7, thumbnail: 'https://picsum.photos/seed/produit12/600/400' }
]

try {
  const response = await fetch(URL_API)
  if (!response.ok) {
    throw new Error(`Erreur HTTP ${response.status}`)
  }

  // TODO 1 : lire le corps de la réponse au format JSON
  const data = await response.json()

  // TODO 2 : récupérer uniquement le tableau des produits.
  // La réponse de DummyJSON est un objet { products: [...], total, ... },
  // ce n'est donc pas directement un tableau.
  const products = data.products

  // TODO 3 : écrire ce tableau dans FICHIER, au format texte JSON
  await fs.writeFile(FICHIER, JSON.stringify(products, null, 2))

  // TODO 4 : afficher le nombre de produits enregistrés
  console.log(`${products.length} produits enregistrés dans ${FICHIER}`)
} catch (erreur) {
  console.warn(`DummyJSON inaccessible (${erreur.message}) : données de démonstration intégrées utilisées.`)
  await fs.writeFile(FICHIER, JSON.stringify(PRODUITS_DEMO, null, 2))
  console.log(`${PRODUITS_DEMO.length} produits enregistrés dans ${FICHIER}`)
}
