import { IUser } from "@/types/user.type";
import mongoose from "mongoose";

const userSchema = new mongoose.Schema<IUser>({
    name: {
        type: String,
        trim: true,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: [true, "Email is required"],
    },
    password: {
        type: String,
        required: [true, "Password is required"]
    },
    number: {
        type: String,
        required: [true, "Number is required"]
    }
}, {
    timestamps: true
});


export const User = mongoose.model("User", userSchema);