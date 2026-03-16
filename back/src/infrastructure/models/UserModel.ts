import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface UserDocument extends Document {
  email: string;
  name: string;
  role: string;
  password: string;
  salt: string;
  otpSecret?: string;
  otpEnabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<UserDocument>(
  {
    email: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    role: { type: String, required: true },
    password: { type: String, required: true },
    salt: { type: String, required: true },
    otpSecret: { type: String, required: false },
    otpEnabled: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  },
);

export const UserModel: Model<UserDocument> =
  mongoose.models.User || mongoose.model<UserDocument>("User", UserSchema);

