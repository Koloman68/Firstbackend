import express from "express";
import mongoose from "mongoose";
import { register } from "./controller/userController.js";
const app = express()
const PORT = 3000

app.use(express.json())

app.get("/", (req, res) => {
    res.send("Hello World")
})

//register route
app.post("/api/register", register)






mongoose
.connect(
    "mongodb+srv://princenizzy12_db_user:jumiashopping1@shopping.cbx9hnu.mongodb.net/?retryWrites=true&w=majority&appName=Shopping"
)
.then(() => console.log("connected to db"))
.catch((err) => console.log(err))


app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})