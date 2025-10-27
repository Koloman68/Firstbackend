import mongoose from "mongoose"

const userSchema = mongoose.Schema(

{
    name: {
        type: String,
        trim: true,
        required: true,
    },
    email: {
        type: String,
        trim: true,
        required: true,
        lowercase: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
},
{timestamps: true}
);

const User = mongoose.model("user", userSchema);
export default User;