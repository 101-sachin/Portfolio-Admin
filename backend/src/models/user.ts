import mongoose, { Schema } from 'mongoose';

interface IUser {
  username: string;
  password: string;
  plainPassword?: string;
  role: 'admin' | 'user';
  createdAt?: Date;
  updatedAt?: Date;
}

const userSchema = new Schema<IUser>({
  username: { type: String, required: true },
  password: { type: String, required: true },
  plainPassword: { type: String },
  role: { type: String, enum: ['admin', 'user'], default: 'user' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

const User = mongoose.model<IUser>('User', userSchema, 'User');

export default User;