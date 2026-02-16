import jwt from "jsonwebtoken";
import {TOKEN} from "../config.js";

const auth = (req,res,next)=>{
    const authHeaders = req.headers.authorization;
    const token = authHeaders && authHeaders.split(" ")[1];

    if(!token) return res.sendStatus(401);

    jwt.verify(token,TOKEN,(err,decoded)=>{
        if(err) return res.sendStatus(403);
        req.user = decoded;
        next();
    })
}

export default auth;