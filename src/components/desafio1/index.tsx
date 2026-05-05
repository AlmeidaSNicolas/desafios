import { useState } from "react"

export function Desafio(){

    const [contadorZumbi, setContadorZumbi] = useState(0);

    const pluskill = () => {
        setContadorZumbi(prevCount => prevCount + 1);
    }

    return(
        <>
            <h1>Sua cotação atual de zumbis é {contadorZumbi}</h1>

            <p>Aumente-a clicando abaixo:</p>

            <button onClick={pluskill} > clicar </button>
        </>
    )
}