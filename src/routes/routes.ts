import express from 'express'

const router = express.Router();

router.get("/api/welcome" , (req,res) => {
    res.status(200).send("Node Server is running...")
})

export default router;