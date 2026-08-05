import express from "express";
import {createServer} from "node:http";

import { Server } from "socket.io";

import mongoose from "mongoose";
import {connectToSocket} from "./controllers/socketManager.js"

import cors from "cors";
import userRoutes from "./routes/user.route.js"
import { connect } from "node:http2";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);

app.set("port",(process.env.PORT || 8000))
app.use(cors());
app.use(express.json({limit: "40kb"}));
app.use(express.urlencoded({limit:"40kb", extended:true}));
app.use("/api/v1/users",userRoutes);

 const start = async()=>{
app.set("mongo_user")
    const connectionDb = await mongoose.connect("mongodb+srv://gulshanya9837_db_user:TPr5DoX0XR1rBYPg@cluster0.sgm7ght.mongodb.net/ConnectSphere?retryWrites=true&w=majority")

    console.log(`mongo connect db host: ${connectionDb.connection.host}`)
    server.listen(app.get("port"),()=>{
        console.log("listing on port 8000")
    });
 }

 start();