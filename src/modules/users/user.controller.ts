import { Request, Response } from "express";
import { pool } from "../../config/db";
import { userService } from "./user.service";




const createUser =  async(req:Request, res: Response) =>{
    //  const{ name, email, password, role, phone} = req.body;

     try{
        const result = await userService.createUser(req.body);


         res.status(201).json({
            success:true,
            message:"Data Instered Successfully",
            data: result.rows[0]
        });
     }catch(err:any){
        res.status(500).json({
            success:false,
            message:err.message
        })
     }
  
}

const getUser = async(req:Request, res:Response) =>{
  try{
    const result =  await userService.getUser();
    res.status(201).json({
      success:true,
      message:"users retrieved successfully",
      data:result.rows
    });

  }catch(err:any){
     res.status(500).json({
      success:false,
      message:err.message,
      datails:err
     });
  }
}

const getSingleuser =  async (req:Request, res:Response) =>{
 try{
  const result = await userService.getSingleuser(req.params.id as string);
  if(result.rows.length === 0) {
    res.status(404).json({
      success:false,
      message:"User not found"
    })
  }else{
    res.status(200).json({
      success: true,
      message:"User fetched successfullyy",
      data:result.rows[0]
    });
  }

 }catch(err:any){
  res.status(500).json({
    success:false,
    message:err.message
  })
 }
}

const updateUser = async (req:Request, res:Response) =>{
  const{name, email} =  req.body
 try{
  const result = await userService.updateUser(name, email, req.params.id!)
   
  
  if(result.rows.length === 0) {
    res.status(404).json({
      success:false,
      message:"User not found"
    })
  }else{
    res.status(200).json({
      success: true,
      message:"User updated successfullyy",
      data:result.rows[0]
    });
  }

 }catch(err:any){
  res.status(500).json({
    success:false,
    message:err.message
  })
 }
}

const deleteUser = async (req:Request, res:Response) =>{
 try{
  const result = await userService.deleteUser(req.params.id!)
  if(result.rowCount === 0) {
    res.status(404).json({
      success:false,
      message:"User not found"
    })
  }else{
    res.status(200).json({
      success: true,
      message:"User deleted successfullyy",
      data: result.rows
    });
  }

 }catch(err:any){
  res.status(500).json({
    success:false,
    message:err.message
  })
 }
}

export const userControllers = {
    createUser,
    getUser,
    getSingleuser,
    updateUser,
    deleteUser
}