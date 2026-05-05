import { useState } from "react"

export function Desafiocinco(){

    const [fraldas, setfraldas] = useState(10)

    const menosFraldas = () => {
        setfraldas(prevCont => prevCont -1)
    }

    const maisFraldas = () => {
        setfraldas(prevPlus => prevPlus + 20)
    }

    return(
        <>
            <h2>Numero atual de fraldas{fraldas}</h2>

            <button onClick={(menosFraldas)}>Trocar fralda</button>

            <button onClick={(maisFraldas)} >Comprar novo pacote</button>

        </>
    )
}