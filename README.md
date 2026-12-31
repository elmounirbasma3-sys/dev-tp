# dev-tp — TP : une API de produits avec Node.js et Express

Petite application de catalogue construite étape par étape :

1. `data/seed.js` récupère les produits de l'API publique DummyJSON avec `fetch` et les enregistre dans `data/products.json`.
2. `app.js` crée le serveur Express (`express.json()`, fichiers statiques, routeur `/products`).
3. `routes/products.js` expose les cinq endpoints CRUD des produits.
4. `test.http` teste l'API avec l'extension VS Code **REST Client**.
5. `public/` affiche les produits sous forme de cartes Bootstrap, avec recherche, filtre par catégorie et tri.

## Arborescence

```
tp-produits/
├── app.js              # serveur Express (port 3000)
├── package.json        # "type": "module", scripts seed / start / dev
├── package-lock.json
├── test.http           # requêtes REST Client
├── data/
│   ├── seed.js         # remplit products.json depuis DummyJSON
│   └── products.json   # créé par seed.js
├── routes/
│   └── products.js     # GET / POST / PATCH / DELETE sur /products
└── public/
    ├── index.html      # page du catalogue (Bootstrap)
    └── js/
        └── app.js      # chargement, détail, suppression, filtres et tri
```

> Les fichiers sont à la racine de ce dépôt (le dossier `tp-produits/` du sujet correspond donc à la racine du projet). Toutes les commandes se lancent depuis cette racine, car les chemins comme `./data/products.json` partent du dossier où `node` est lancé.

## Lancer le projet

Prérequis : Node.js 22 ou plus récent (`node -v`).

```bash
npm install        # installe Express
npm run seed       # crée data/products.json à partir de DummyJSON
npm run dev        # démarre le serveur avec rechargement automatique
# ou : npm start
```

Puis ouvrir http://localhost:3000 : le catalogue s'affiche, avec **Détail** et **Supprimer** sur chaque carte.

> **Note seed :** sur une machine connectée à Internet, `npm run seed` enregistre les produits de DummyJSON (la réponse est un objet, les produits sont dans sa propriété `products`). Si DummyJSON est inaccessible, le script utilise un petit jeu de données de démonstration intégré pour que le TP reste testable hors-ligne.

## Endpoints

| Méthode | Chemin          | Rôle                     | Succès | Erreur |
| ------- | --------------- | ------------------------ | ------ | ------ |
| GET     | `/products`     | tous les produits        | 200    | —      |
| GET     | `/products/:id` | un produit               | 200    | 404    |
| POST    | `/products`     | ajouter un produit       | 201    | 400 si `title`/`price` manque |
| PATCH   | `/products/:id` | modifier en partie       | 200    | 404    |
| DELETE  | `/products/:id` | supprimer                | 204 (sans contenu) | 404 |

Les erreurs renvoient du JSON, par ex. `{ "message": "Produit introuvable" }` pour un 404. Le `PATCH` fusionne les champs reçus avec le produit existant sans permettre de changer son `id`. Les modifications sont enregistrées dans `data/products.json` : relancer `npm run seed` restaure les données de départ.

## Tests (étape 4)

Ouvrir `test.http` dans VS Code et cliquer sur **Send Request** au-dessus de chaque requête (après `npm run seed`). Codes obtenus, tous égaux aux codes attendus :

| Cas à tester                          | Code attendu | Code obtenu |
| ------------------------------------- | ------------ | ----------- |
| GET d'un produit inexistant (`/9999`) | 404          | 404         |
| POST sans `price`                     | 400          | 400         |
| PATCH d'un produit inexistant         | 404          | 404         |
| DELETE d'un produit inexistant        | 404          | 404         |

Vérifiés également : GET liste (200), GET un produit (200), POST valide (201 avec un nouvel `id`), PATCH du prix seul (200, les autres propriétés sont conservées), DELETE (204 au premier envoi, 404 au second).

### Question : que contient `req.body` sans `app.use(express.json())` ?

Sans ce middleware, Express ne lit pas le corps JSON envoyé par le client : **`req.body` vaut `undefined`** (vérifié avec Express 5). Les routes POST/PATCH ne reçoivent donc aucune donnée — d'où le `req.body ?? {}` dans `routes/products.js`, qui conduit alors à une erreur 400 pour le POST au lieu de données inexploitables. Remettez bien la ligne `app.use(express.json())` après l'essai.

## Fonctionnalités de la page (étapes 5 et 6)

- Cartes Bootstrap construites depuis un `<template>` cloné pour chaque produit (titre et prix remplis en `textContent`, jamais en `innerHTML`).
- **Détail** : appelle `GET /products/:id` et affiche description, catégorie, prix, note et stock dans une fenêtre modale Bootstrap.
- **Supprimer** : demande une confirmation (`confirm`), envoie `DELETE /products/:id`, puis retire la carte — elle ne revient pas au rechargement car la suppression est enregistrée côté serveur.
- **Recherche** par titre (insensible à la casse), **filtre par catégorie** (rempli automatiquement depuis les produits), **tri** par titre/prix/note en ordre croissant ou décroissant — le tout côté navigateur, sans nouvel appel à l'API : le tableau `products` conserve tous les produits, `filtrer()`/`trier()` calculent la vue à afficher et le compteur indique le nombre de résultats (« Aucun résultat » si vide). Le tri s'applique à une copie (`[...produits]`) pour ne pas modifier l'ordre d'origine.
