import jwt from "jsonwebtoken"

export function generateToken(userName, role, userId) {

    let token =jwt.sign({ userId, userName, role }, process.env.SECRET, { expiresIn: "3m" })
    return token;
}