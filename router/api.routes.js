import express from "express";
import bcryt from "bcrypt";
import db from "../db.js";
import jwt from "jsonwebtoken";
import { TOKEN } from "../config.js"; 
const router = express.Router();

router.get("/",(req,res)=>{
    res.json({nombre:[
        "Diego",
        "Jose",
        "Marco",
        "Luis"
    ]})
})

router.post("/register",async (req,res)=>{
    const {password, username} = req.body;

    console.log(username,password)

    const hashedPassword = await bcryt.hash(password,10);

    try {
        const tsmt = db.prepare('INSERT INTO usuarios (username,password) VALUES (?,?)')
        tsmt.run(username,hashedPassword);
        res.json({message:"Usuario creado"})
    } catch (error) {
        res.status(400).json({message:"Error al crear usuario", error})
    }
})

router.post("/login",async (req,res)=>{
    const {username,password} = req.body;

    const user = db.prepare('SELECT * FROM usuarios WHERE username = ?').all(username)[0];

    console.log(user)
    const validPassword = await bcryt.compare(password,user.password);

    if(!validPassword) return res.status(400).json({message:"Credenciales incorrectas."});

    const token = jwt.sign(
        {id:user.id,username:user.username},
        TOKEN,
        {expiresIn: '1h'}
    )

    res.json({token})
})

export default router;