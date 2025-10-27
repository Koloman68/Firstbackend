import User from "../model/userModels.js";
import bcrypt from "bcrypt"
export const register = async (req, res) => {
    try{
        const {name, email, password} = req.body
        if(!email || !password) {
            return res.status(400).json({message: "email and password required"})
        }
        
        const exsisting = await User.findOne({email})
        if(exsisting){
            return res.status(409).json({message: "user already exsist"})
        }

        const saltRounds = 10
        const passwordHash = await bcrypt.hash(password, saltRounds)
        console.log(passwordHash)

        const user = new User({name, email, password :passwordHash})
        console.log(email, passwordHash, name)

        await user.save()

        res.status(200).json({message: "Successful registration"})
    } catch(error){
        res.status(500).json({message: "registration server error"})
    }
};