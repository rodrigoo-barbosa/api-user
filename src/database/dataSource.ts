import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";

dotenv.config();

export const appDataSource =  new DataSource({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "postgres",
    password: "123",
    database: "users",
    entities: ["src/entitys/*.ts"],
    synchronize: true,
    logging: true,
})
