import {get} from "http";
import { IUserRepository, UserRepository } from "../repositories/user.repository";

import { User } from "../types/user.type";

let  userRepository: IUserRepository = new UserRepository();

export class UserService {
    getAllUsers(): User[] {
        return userRepository.getAll();
    }

    getUserById(id: string): User | undefined {
        return userRepository.getById(id);
    }

    createUser(user: User): void {
        userRepository.create(user);
    }

    updateUser(id: string, userData: Partial<User>): boolean {
        return userRepository.update(id, userData);
    }

    deleteUser(id: string): boolean {
        return userRepository.delete(id);
    }
}