import express from "express"
import fs from "fs"
import cors from "cors"
import { exec } from "child_process"

const app = express()

app.use(cors())
app.use(express.json())

const HOME="/data/data/com.termux/files/home"

app.get("/files",(req,res)=>{
fs.readdir(HOME,(err,files)=>{
res.json(files)
})
})

app.post("/delete",(req,res)=>{
fs.unlink(req.body.path,()=>{
res.send("deleted")
})
})

app.post("/copy",(req,res)=>{
fs.copyFile(req.body.from,req.body.to,()=>{
res.send("copied")
})
})

app.post("/run",(req,res)=>{
exec(req.body.cmd,(err,stdout,stderr)=>{
res.send(stdout||stderr)
})
})

app.post("/gitpush",(req,res)=>{
exec("git add . && git commit -m 'update' && git push",(err,stdout)=>{
res.send(stdout)
})
})

app.listen(3001,()=>{
console.log("API running on 3001")
})