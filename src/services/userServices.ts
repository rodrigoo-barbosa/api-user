import { Repository } from "typeorm";
import Users from "../entitys/user.js";

class UserService {
    private userRepository: Repository<Users>;

    constructor(userRepository: Repository<Users>) {
        this.userRepository = userRepository;
    }

    public async getAllUsers(): Promise<Users[]> {
        return await this.userRepository.find();
    }

    public async addUser(body: Partial<Users>): Promise<Users> {
        const { nome, email, genero, password, status } = body;

        if (!nome || !email || !genero || !password) {
            throw new Error("Campos obrigatórios ausentes: nome, email, genero, password");
        }

        const usuarioExiste = await this.userRepository.findOne({ where: { email } });
        if (usuarioExiste) {
            throw new Error("E-mail já cadastrado");
        }

        const novoUsuario = this.userRepository.create({
            nome,
            email,
            genero,
            password,
            status: status ?? true,
        });

        await this.userRepository.save(novoUsuario);
        return novoUsuario;
    }

    public async updateUser(id: string, body: Partial<Users>): Promise<Users> {
        const usuario = await this.userRepository.findOne({ where: { id } });
        if (!usuario) {
            throw new Error("Usuário não encontrado");
        }

        const atualizado = this.userRepository.merge(usuario, body);
        await this.userRepository.save(atualizado);
        return atualizado;
    }

    public async deleteUser(id: string): Promise<void> {
        const usuario = await this.userRepository.findOne({ where: { id } });
        if (!usuario) {
            throw new Error("Usuário não encontrado");
        }
        await this.userRepository.remove(usuario);
    }
}

export default UserService;