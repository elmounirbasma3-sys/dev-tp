const liste = document.querySelector('#liste')
const modele = document.querySelector('#modele-carte')
const modale = new bootstrap.Modal('#modale')

const recherche = document.querySelector('#recherche')
const categorie = document.querySelector('#categorie')
const tri = document.querySelector('#tri')
const ordre = document.querySelector('#ordre')
const compteur = document.querySelector('#compteur')

let products = []

// Demande les produits à l'API
async function chargerProduits() {
  const response = await fetch('/products')
  products = await response.json()
  remplirCategories()
  actualiser()
}

// Construit la carte d'un produit
function creerCarte(product) {
  const carte = modele.content.cloneNode(true)

  if (product.thumbnail) {
    carte.querySelector('img').src = product.thumbnail
  } else {
    carte.querySelector('img').remove()
  }

  // textContent affiche la valeur comme du simple texte (jamais de HTML interprété).
  carte.querySelector('.card-title').textContent = product.title ?? ''
  carte.querySelector('.prix').textContent =
    product.price === undefined || product.price === null ? '' : `${product.price} $`

  carte.querySelector('.btn-detail').addEventListener('click', () => voirDetail(product.id))
  carte.querySelector('.btn-supprimer').addEventListener('click', () => supprimer(product.id))

  return carte
}

// Affiche un tableau de produits
function afficher(produits) {
  liste.replaceChildren(...produits.map(creerCarte))
}

async function voirDetail(id) {
  const response = await fetch(`/products/${id}`)
  if (!response.ok) {
    alert('Produit introuvable')
    return
  }
  const product = await response.json()

  document.querySelector('#detail-titre').textContent = product.title ?? ''
  document.querySelector('#detail-description').textContent = product.description ?? ''
  document.querySelector('#detail-categorie').textContent = product.category ?? ''
  document.querySelector('#detail-prix').textContent = product.price ?? ''
  document.querySelector('#detail-note').textContent = product.rating ?? ''
  document.querySelector('#detail-stock').textContent = product.stock ?? ''

  modale.show()
}

async function supprimer(id) {
  if (!confirm('Supprimer ce produit ?')) return

  const response = await fetch(`/products/${id}`, { method: 'DELETE' })
  if (!response.ok) {
    alert("Impossible de supprimer ce produit")
    return
  }

  products = products.filter((p) => p.id !== id)
  actualiser()
}

function remplirCategories() {
  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))].sort()
  for (const nom of categories) {
    categorie.add(new Option(nom, nom))
  }
}

function filtrer(produits) {
  const texte = recherche.value.trim().toLowerCase()

  return produits.filter((p) => {
    const titre = (p.title ?? '').toLowerCase()
    const okTexte = !texte || titre.includes(texte)
    const okCategorie = !categorie.value || p.category === categorie.value
    return okTexte && okCategorie
  })
}

function trier(produits) {
  const champ = tri.value
  if (champ === '') return produits

  const sens = ordre.value === 'asc' ? 1 : -1

  // sort() modifie le tableau d'origine : on trie donc une copie.
  const copie = [...produits]
  copie.sort((a, b) => {
    if (champ === 'title') {
      return sens * String(a.title ?? '').localeCompare(String(b.title ?? ''))
    }
    return sens * ((a[champ] ?? 0) - (b[champ] ?? 0))
  })
  return copie
}

function actualiser() {
  const visibles = trier(filtrer(products))
  afficher(visibles)
  compteur.textContent =
    visibles.length === 0 ? 'Aucun résultat' : `${visibles.length} produit(s)`
}

recherche.addEventListener('input', actualiser)
categorie.addEventListener('change', actualiser)
tri.addEventListener('change', actualiser)
ordre.addEventListener('change', actualiser)

chargerProduits()
