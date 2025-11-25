import { Request, Response } from "express";
import { UserService } from "../services/user.service";
import { UserSchema, User } from "../types/user.type"; // Your zod schema

export class UserController {
  private userService = new UserService();

  // GET all users
  getAllUsers = (req: Request, res: Response) => {
    const users = this.userService.getAllUsers();
    return res.json(users);
  };

  // GET single user by ID
  getUserById = (req: Request, res: Response) => {
    const id = req.params.id;
    try {
      const user = this.userService.getUserById(id);
      return res.json(user);
    } catch (err: any) {
      return res.status(404).json({ error: err.message });
    }
  };

  // CREATE new user
  createUser = (req: Request, res: Response) => {
    try {
      // Validate request body using Zod schema
      const parsedUser = UserSchema.parse(req.body);

      const newUser = this.userService.createUser(parsedUser);
      return res.status(201).json(newUser);
    } catch (err: any) {
      if (err.errors) {
        // Zod validation errors
        return res.status(400).json({ error: err.errors });
      }
      return res.status(400).json({ error: err.message });
    }
  };

  // UPDATE existing user
  updateUser = (req: Request, res: Response) => {
    const id = req.params.id;
    try {
      const parsedUser = UserSchema.parse(req.body);
      const updatedUser = this.userService.updateUser(id, parsedUser);
      return res.json(updatedUser);
    } catch (err: any) {
      if (err.errors) {
        return res.status(400).json({ error: err.errors });
      }
      if (err.message === "User not found") {
        return res.status(404).json({ error: err.message });
      }
      return res.status(409).json({ error: err.message }); // conflict errors
    }
  };

  // DELETE user
  deleteUser = (req: Request, res: Response) => {
    const id = req.params.id;
    try {
      this.userService.deleteUser(id);
      return res.status(204).send();
    } catch (err: any) {
      return res.status(404).json({ error: err.message });
    }
  };
}
