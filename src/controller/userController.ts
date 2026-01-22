import type { Request, Response } from "express";
import UserService from "../services/userServices.js";

export default class UserController {
    constructor(private userService: UserService) {}

    public async getAllUsers(req: Request, res: Response) {
        try {
            const users = await this.userService.getAllUsers();
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({ message: "Erro interno do servidor!" });
        }
    }

    public async addUser(req: Request, res: Response) {
        try {
            const { nome, email, genero, password, status } = req.body ?? {};
            if (!nome || !email || !genero || !password) {
                return res.status(400).json({
                    message: "Campos obrigatórios: nome, email, genero, password",
                });
            }
            const user = await this.userService.addUser({
                nome,
                email,
                genero,
                password,
                status,
            });
            res.status(201).json(user);
        } catch (error: unknown) {
            const message = (error as Error)?.message ?? "Erro ao criar usuário";
            res.status(400).json({ message });
        }
    }

    public async updateUser(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const body = req.body ?? {};
            const user = await this.userService.updateUser(id as string, body);
            res.status(200).json(user);
        } catch (error: unknown) {
            const message = (error as Error)?.message ?? "Usuário não encontrado";
            res.status(404).json({ message });
        }
    }

    public async deleteUser(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await this.userService.deleteUser(id as string);
            res.status(204).send();
        } catch (error: unknown) {
            const message = (error as Error)?.message ?? "Usuário não encontrado";
            res.status(404).json({ message });
        }
    }
}
