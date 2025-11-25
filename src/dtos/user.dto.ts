import {z} from 'zod';
import { UserSchema } from '../types/user.type';


export const CreateUserDTO = UserSchema.omit({id: true});
export const UpdateUserDTO = UserSchema.partial().omit({id: true});