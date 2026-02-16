import express from "express";
import path from "path";
import {__dirname, PORT} from "./config.js";
import apiRouter from "./router/api.routes.js";
import clienteRouter from "./router/cliente.routes.js";
const app = express();

//Config
app.use(express.json());
app.use(express.static(path.join(__dirname,"/public")))

//Rutas
app.use("/",clienteRouter)
app.use("/api",apiRouter);

app.listen(PORT,()=>{
    console.log(`Servidor escuchando en el puerto ${PORT}`)
})