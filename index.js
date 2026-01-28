import express, { response } from "express";
import mysql from "mysql";
import cors from "cors";
import { configDB } from "./configDB.js";

const db = mysql.createConnection(configDB)
const app = express()
app.use(cors())
app.use(express.json())
const port =8000


app.get("/api/categories",(req,resp)=>{
    const sql = "SELECT * from categories order by name"
    db.query(sql, (error, result) =>{
        if(error){
            console.log(error);
            resp.status(500).json({error:"Adatbázis Hiba!!"})
        }else{
            resp.status(200).send(result)
        }   
    })
})

//egy bizonyos kategóriába tartózó ételek:  
app.get("/api/foodsbycateg/:categId",(req, resp)=>{
    const {categId} = req.params
    const sql="SELECT foods.id, foods.title,foods.photo,foods.price,categories.name from foods,categories WHERE foods.categId = categories.id AND categories.id = ?;"
    const values = [categId]
    db.query(sql,values,(error,result)=>{
        if(error){
            console.log(error);
            resp.status(500).json({error:"Adatbázis Hiba!!"})
        }else{
            resp.status(200).send(result)
        }   
    })
})

app.get("/api/foodsbysearch/:searchedWord",(req,resp)=>{
    const {searchedWord} = req.params
    
    
    const sql = `SELECT foods.id, foods.title,foods.photo,foods.price,categories.name from foods,categories WHERE foods.categId = categories.id and instr(foods.title,?)>0`
    const values =  [searchedWord]
    db.query(sql,values, (error, result) =>{
        if(error){
            console.log(error);
            resp.status(500).json({error:"Adatbázis Hiba!!"})
        }else if( result.length==0){
            resp.status(404).json({msg:"The search returned no result"})
        }
            else{
            resp.status(200).send(result)
        }   
    })
})

app.put("/api/food/:id",(req, resp)=>{
    const {id} = req.params
    const {price} = req.body
    const sql = `update foods set price=? where id=?`
    const values = [price, id]
    db.query(sql,values,(error,result)=>{
        if(error){
            console.log(error);
            resp.status(500).json({error:"Adatbázis Hiba!!"})
        }else{
            resp.status(200).json({msg:"Successfully updated!"})
        }   
    })
})

app.post("/api/categories",(req, resp)=>{
    const {name,photo,description} = req.body
    const sql = `insert into categories (name, photo, descr) VALUES (?, ?, ?)`
    const values = [name, photo, description]
    db.query(sql,values,(error,result)=>{
        if(error){
            console.log(error);
            resp.status(500).json({error:"Adatbázis Hiba!!"})
        }else{
            resp.status(200).json({msg:"Successfully updated!"})
        }   
    })
})




app.listen(port,  ()=>console.log(`Server listening on port: ${port}`))

