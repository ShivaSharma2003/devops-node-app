import express from 'express'
import router from './routes/routes'
const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json());
app.use(router);

app.get("/" , (req,res) => {
    res.json({messgae: "node application is running..."})
})

app.listen(PORT , () => {
    console.log(`Server running at http://localhost:${PORT}`)
})