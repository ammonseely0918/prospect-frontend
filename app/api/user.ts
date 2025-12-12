'use server';
import User, { IUser } from "@/app/models/userModel";
import connectDB from "@/app/lib/db";

export const createUser = async (user: IUser) => {
    await connectDB();
    try {
        const u = await User.findOne({ email: user?.email })
        if (u) {
            return { message: 'This email is used' };
        } else {
            const newUser = await User.create(user);
            newUser.save();
            return JSON.parse(JSON.stringify(newUser));
        }
    } catch (error) {
        console.log(error);
        return { message: 'error creating a user' };
    }
};

export const getUser = async (email: string) => {
    await connectDB();
    try {
        const user: IUser | null = await User.findOne({ email });
        return JSON.parse(JSON.stringify(user))
    } catch (error) {
        console.log(error);
        return { message: 'error getting a user' };
    }
};

export const deleteUser = async (userId: string) => {
    await connectDB();
    try {
        await User.deleteOne({_id: userId});
        return ('User deleted');
    } catch (error) {
        return {message: 'error deleting User'};
    }
}