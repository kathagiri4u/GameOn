import express from 'express'
import cors from 'cors'
import espnRouter from './routes/espn.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.use('/api/espn', espnRouter)

app.listen(PORT, () => {
  console.log(`GameOn server running on http://localhost:${PORT}`)
})
