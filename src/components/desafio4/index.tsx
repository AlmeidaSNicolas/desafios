import { useState } from "react"

export function Desafio4(){

    const [distancia, setDistancia] = useState(0)

    const plusKm = () => {
        setDistancia(prevKm => prevKm + 1)
    }

    const reduceKm = () => {
        setDistancia(redKm => redKm - 1)
    }

    return (
        <>
            <p>Distancia percorrida em KMS hoje: {distancia} </p>

            <button style={{alignItems: 'center',display: 'flex', width: '10rem'}} onClick={plusKm} >Corri + 1 </button>

            <button onClick={reduceKm}> Zerar KMS </button>
            {}
        </>
    )
}