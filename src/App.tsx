import FileManager from "./FileManager"
import Terminal from "./Terminal"
import Github from "./Github"

export default function App(){

return(

<div style={{
background:"#0f172a",
minHeight:"100vh",
color:"#e2e8f0",
fontFamily:"Arial",
padding:"20px"
}}>

<h1 style={{
fontSize:"28px",
marginBottom:"20px"
}}>
⚡ Termux Control Panel
</h1>

<div style={{
display:"grid",
gridTemplateColumns:"1fr 1fr",
gap:"20px"
}}>

<div style={{
background:"#1e293b",
padding:"15px",
borderRadius:"10px"
}}>
<FileManager/>
</div>

<div style={{
background:"#1e293b",
padding:"15px",
borderRadius:"10px"
}}>
<Terminal/>
</div>

</div>

<div style={{
marginTop:"20px",
background:"#1e293b",
padding:"15px",
borderRadius:"10px"
}}>
<Github/>
</div>

</div>

)

}