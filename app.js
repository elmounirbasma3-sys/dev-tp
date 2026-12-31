import express from 'express'
import productsRouter from './routes/products.js'

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

app.get('/', (req, res) => {
  res.send('Bonjour Express')
})

app.use('/products', productsRouter)

app.listen(PORT, () => {
  console.log(`Serveur démarré : http://localhost:${PORT}`)
})
