import { User } from "../types/user.type";

// In-memory storage -
let users: User[] = [
  {
    id: "user1",
    username: "john_doe",
    email: "john@example.com",
    name: "John Doe",
    age: 30,
  },
  {
    id: "user2",
    username: "jane_smith",
    email: "jane@example.com",
    name: "Jane Smith",
    age: 25,
  },
];


export interface IUserRepository {   
    getAll(): User[];
    getById(id: string): User | undefined;
    create(user: User): void;
    update(id: string, user: Partial<User>): boolean;
    delete(id: string): boolean;
}
export class UserRepository implements IUserRepository {
    getAll(): User[] {
        return users;
    }

    getById(id: string): User | undefined {
        return users.find(user => user.id === id);
    }

    create(user: User): void {
        users.push(user);
    }

    update(id: string, userData: Partial<User>): boolean {
        const userIndex = users.findIndex(user => user.id === id);
        if (userIndex === -1) {
            return false;
        }
        users[userIndex] = { ...users[userIndex], ...userData };
        return true;
    }

    delete(id: string): boolean {
        const userIndex = users.findIndex(user => user.id === id);
        if (userIndex === -1) {
            return false;
        }
        users.splice(userIndex, 1);
        return true;
    }
}