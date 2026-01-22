import { Router } from "express";
import UserController from "../controller/userController.js";
import UserService from "../services/userServices.js";
import Users from "../entitys/user.js";
import { appDataSource } from "../database/dataSource.js";

const router = Router();

const userRepository = appDataSource.getRepository(Users);
const userService = new UserService(userRepository);
const controller = new UserController(userService);

router.get("/users", controller.getAllUsers.bind(controller));
router.post("/users", controller.addUser.bind(controller));
router.put("/users/:id", controller.updateUser.bind(controller));
router.delete("/users/:id", controller.deleteUser.bind(controller));

export default router;
