export default function Github(){

function deploy(){

fetch("http://localhost:3001/gitpush",{method:"POST"})

}

return(

<div>

<h2>GitHub Deploy</h2>

<button onClick={deploy}>
Enviar atualização
</button>

</div>

)

}