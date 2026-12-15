import express from "express" 
import dotenv from "dotenv"
import { db } from "../src/prisma/db.ts";
import { ProductDto } from "./dto/productDTO.js";

const app = express();

dotenv.config();
const PORT = process.env.PORT || 3000;

app.get('/api', (req, res) => {
    res.send("hello world")
});

app.get('/products', async (req, res) => {
    try {
        const p = await db.orm.public.Product.all();

        res.status(201).json({
            success:true,
            data:p.map(ProductDto)
        });
    } catch (error) {
        res.status(500).json({
            success:false,
            message: error.message
        })
    }
});

app.listen(PORT, () => {
    console.log(`Express API running in port : ` + PORT);
});