import {useState} from "react"

export default function Terminal(){

const [cmd,setCmd]=useState("")
const [out,setOut]=useState("")

function run(){

fetch("http://localhost:3001/run",{

method:"POST",

headers:{"Content-Type":"application/json"},

body:JSON.stringify({cmd})

})

.then(r=>r.text())
.then(setOut)

}

return(

<div>

<h2>⌨ Terminal</h2>

<input
value={cmd}
onChange={e=>setCmd(e.target.value)}
placeholder="Digite comando"
style={{
width:"70%",
padding:"8px",
marginRight:"10px"
}}
/>

<button onClick={run}>
Executar
</button>

<pre style={{
marginTop:"10px",
background:"#020617",
padding:"10px"
}}>
{out}
</pre>

</div>

)

}