import { useState } from "react"

export function Desafio2(){

    const [jogadas, setJogadas] = useState('Nenhuma jogada selecionada')
   
    

    return(
        <>
            <h1>Atualmente jogamos  {jogadas}</h1>

            <button id="1" onClick={() => setJogadas('Levantamento rapido')} >Levantamento rapido</button>

            <button onClick={() => setJogadas('Bola de xeque')}>Bola de xeque</button>

            <button onClick={() => setJogadas('Ataque pelo meio')}>Ataque pelo meio</button>
            
        </>
    )
}