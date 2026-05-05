import { useState } from "react"

export function Desafiosete(){

    const [tecnologia, setTecnologia] = useState('nenhuma')
    const [horasFocada, setHorasFocada] = useState(0)

    const EstudyHours = () => {
        setHorasFocada(prevHours => prevHours + 1)
    }


    return(
        <>
            <h2>Hoje eu foquei por {horasFocada} em {tecnologia} </h2>

            <button onClick={() => setTecnologia('React')} > Estudei  </button>
            <button onClick={() => setTecnologia(' nodejs')} > Estudei </button>
            <button onClick={() => setTecnologia(' Docker')}> Revisei </button>

            <button onClick={EstudyHours} >Horas de foco: </button>

        </>
    )
}