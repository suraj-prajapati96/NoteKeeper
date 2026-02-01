import express from 'express'
import dotenv, { config } from 'dotenv'
import mongoose, { mongo } from 'mongoose'
import cors from 'cors'
import noteRoute from './routes/note.route.js'

dotenv.config()
const app = express()
const port = process.env.PORT || 4002

//Database Connection Code
try {
    mongoose.connect(process.env.MONGO_URL)
    console.log("Successfully connected to MongoDB");
} catch (error) {
    console.log("Not Connect to MongoDB..",error);
}
app.use(express.json());
app.use(cors());
app.use("/api/v1/noteapp",noteRoute);
app.listen(port, () => {
  console.log(`Server is running on ${port}`)
})
