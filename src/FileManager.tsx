import {useEffect,useState} from "react"

export default function FileManager(){

const [files,setFiles]=useState<string[]>([])

function load(){

fetch("http://localhost:3001/files")
.then(r=>r.json())
.then(setFiles)

}

useEffect(load,[])

return(

<div>

<h2>📁 Arquivos</h2>

<ul style={{listStyle:"none",padding:0}}>

{files.map(f=>(

<li key={f}
style={{
padding:"6px",
borderBottom:"1px solid #334155"
}}
>

{f}

</li>

))}

</ul>

</div>

)

}