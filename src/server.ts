import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";

import userRouter from "./routes/userRoutes.js";
import { appDataSource } from "./database/dataSource.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 6060;

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.use('/api', userRouter);

// Tentando se conectar com o banco de dados
appDataSource.initialize()
    .then(() => {
        console.log("Conectad ao banco")
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        })
    })
    .catch((error) => {
        console.log(error)
    })