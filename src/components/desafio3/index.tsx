import { useState } from "react"

export function DesafioTres(){

    const [voos, setVoos] = useState('Aguardando')

    

    

    return(
        <>
            <h2>Estado Atual dos voos = {voos}</h2>

            <button onClick={() => setVoos('Iniciar embarque')} >Iniciar embarque</button>

            <button onClick={() => setVoos('Atrasados ')}>Sinalizar atraso</button>

            <button onClick={() => setVoos('Confirmar decolagem' )}    >Confirmar decolagem </button>
            {voos === 'Confirmar decolagem' && <p>Aeronave no ar!! boa viagem</p>}
            

        </>
    )
}