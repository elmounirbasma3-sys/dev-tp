import express from 'express'
import fs from 'node:fs/promises'

const router = express.Router()
const FICHIER = './data/products.json'

async function readProducts() {
  const texte = await fs.readFile(FICHIER, 'utf-8')
  return JSON.parse(texte)
}

async function writeProducts(products) {
  // Écrire le tableau products dans FICHIER au format JSON lisible.
  await fs.writeFile(FICHIER, JSON.stringify(products, null, 2))
}

// GET /products : tous les produits
router.get('/', async (req, res) => {
  const products = await readProducts()
  res.json(products)
})

// GET /products/:id : un seul produit (404 s'il n'existe pas)
router.get('/:id', async (req, res) => {
  const id = Number(req.params.id)
  const products = await readProducts()
  const product = products.find((p) => p.id === id)

  if (!product) {
    return res.status(404).json({ message: 'Produit introuvable' })
  }

  res.json(product)
})

// POST /products : ajouter un produit (201, ou 400 si title/price manque)
router.post('/', async (req, res) => {
  const body = req.body ?? {}

  if (!body.title || body.price === undefined || body.price === null) {
    return res.status(400).json({ message: 'Les champs title et price sont requis' })
  }

  const products = await readProducts()
  const maxId = Math.max(0, ...products.map((p) => p.id))

  const nouveauProduit = { ...body, id: maxId + 1 }
  products.push(nouveauProduit)
  await writeProducts(products)

  res.status(201).json(nouveauProduit)
})

// PATCH /products/:id : modifier un produit en partie (404 s'il n'existe pas)
router.patch('/:id', async (req, res) => {
  const id = Number(req.params.id)
  const products = await readProducts()

  const index = products.findIndex((p) => p.id === id)
  if (index === -1) {
    return res.status(404).json({ message: 'Produit introuvable' })
  }

  // Fusionner l'ancien produit et le corps reçu, sans laisser changer l'id.
  const produitModifie = { ...products[index], ...(req.body ?? {}), id }
  products[index] = produitModifie
  await writeProducts(products)

  res.json(produitModifie)
})

// DELETE /products/:id : supprimer un produit (204 sans contenu, ou 404)
router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id)
  const products = await readProducts()

  const produitsRestants = products.filter((p) => p.id !== id)
  if (produitsRestants.length === products.length) {
    return res.status(404).json({ message: 'Produit introuvable' })
  }

  await writeProducts(produitsRestants)
  res.status(204).end()
})

export default router
