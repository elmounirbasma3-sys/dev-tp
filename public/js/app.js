const liste = document.querySelector('#liste')
const modele = document.querySelector('#modele-carte')
const modale = new bootstrap.Modal('#modale')

let products = []

// Demande les produits à l'API
async function chargerProduits() {
  const response = await fetch('/products')
  products = await response.json()
  afficher(products)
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
  afficher(products)
}

chargerProduits()
