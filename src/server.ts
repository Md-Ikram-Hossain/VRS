import express, { NextFunction, Request, Response } from "express"

import config from "./config";
import initDB, { pool } from "./config/db";
import logger from "./middleware/logger";
import { userRoutes } from "./modules/users/user.routes";
import { authRoutes } from "./modules/auth/auth.routes";




const app = express()
const port = config.port

// parser
app.use(express.json())


initDB();



app.get("/", logger, (req:Request, res:Response) => {
  res.send('Hello next level programming')
});

// users crud
app.post("/api/v1", userRoutes)

app.use("/auth", authRoutes);
// app.get("/users", async(req:Request, res:Response) =>{
//   try{
//     const result = await pool.query(`SELECT * FROM users`);
//     res.status(201).json({
//       success:true,
//       message:"users retrieved successfully",
//       data:result.rows
//     });

//   }catch(err:any){
//      res.status(500).json({
//       success:false,
//       message:err.message,
//       datails:err
//      });
//   }
// })

// app.get("/users/:id",) 

// app.put("/users/:id", )

// app.delete("/users/:id", ) 


app.use((req, res) =>{
  res.status(404).json({
    success:false,
    message:"Route not found",
    path: req.path
  });
});



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
