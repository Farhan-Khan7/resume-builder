import { IUser } from "@/types/user.type";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";


export interface IUserDocument extends Omit<IUser, '_id'>, mongoose.Document {
    comparePassword(password: string): boolean;
}

const userSchema = new mongoose.Schema<IUserDocument>({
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
        required: [true, "Password is required"],
        minlength: [8, "Minimum 8 charcters required"]
    },
    number: {
        type: String,
        minlength: [10, "min 10 charcter required"],
        maxlength: [10, "max 10 character required"]

    }
}, {
    timestamps: true
});


userSchema.pre("save", function (): void {
    if (!this.isModified("password")) return;
    this.password = bcrypt.hashSync(this.password, 10);
})

userSchema.methods.comparePassword = function (password: string): boolean {
    return bcrypt.compareSync(password, this.password);
}


export const userModel = mongoose.model("User", userSchema);