import { useEffect, useState } from "react"

export function Desafio11(){

    const [incursoesAereas, setIncursoes] = useState(0)
    const [defesa, setDefesas] = useState('Patrulha padrao')

    const Addone = () => {
        setIncursoes(prevIncursor => prevIncursor + 1)
    }

    const diplomatic = () => {
        return setIncursoes(0)
    }

    useEffect(() => {
    if (incursoesAereas > 5) {
        setDefesas("ALERTA VERMELHO: PREPARA INTERCEPTAÇÃO");
    } else if (incursoesAereas === 0) {
        setDefesas("Patrulha padrao");
    }
}, [incursoesAereas]);

    return(
        <>
            <h2>Atualmente tivemos o total de {incursoesAereas} incursões </h2>

            <p>As defesas estao atualmente em uma : {defesa}</p>

            <button style={{margin:'10px', alignItems:'center', justifyContent: 'center'}} onClick={Addone} > Adicionar incursoes </button>
            <button style={{margin:'10px', alignItems:'center', justifyContent: 'center'}} onClick={diplomatic} >  Diplomacia </button>
 

        </>
    )
}