const bcrypt = require("bcryptjs");

const users = require("../models/userModel");

const { generateToken } = require("../utils/jwt");

const signUp = async (name, email, password) => {

    const existingUser = users.find((user) => user.email === email)
    if (existingUser) {
        throw new Error("User already exists");

    }

    const hashPassword = await bcrypt.hash(password, 10)
    const newUser = {

        id: users.length + 1,
        name,
        email,
        password: hashPassword


    }
    users.push(newUser);

    return {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email

    }
   
 

}
 const login = async ({ email, password }) => {
        const user = users.find((user) => user.email === email);

        if (!user) {
            throw new Error("Invalid credentials");
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            throw new Error("Invalid credentials");
        }

        const token = generateToken({
            id: user.id,
            email: user.email,
        });

        return {
            token,
        };
    }

   module.exports = {
        signUp,
        login
    }