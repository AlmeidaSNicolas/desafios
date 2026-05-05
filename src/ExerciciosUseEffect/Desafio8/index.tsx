import { useEffect, useState } from "react"

export function Desafio8(){

    const [ciclos, setCiclos] = useState(0);

    const maisUm = () => {
        setCiclos(prevValue => prevValue + 1)
    }

    useEffect(() => {
        document.title = `Foco : X ${ciclos}`
    }, [ciclos]
)

    return(
        <>
            <h2>ciclos de pomodoro finalizados {ciclos} </h2>

            <button onClick={maisUm} >Completar Ciclo</button>
        </>
    )
}