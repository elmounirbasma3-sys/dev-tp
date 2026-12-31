import express from 'express'

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

app.get('/', (req, res) => {
  res.send('Bonjour Express')
})

app.listen(PORT, () => {
  console.log(`Serveur démarré : http://localhost:${PORT}`)
})
