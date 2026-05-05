import { useEffect, useState } from "react"

export function Desafio9(){

    const [status, setStatus] = useState('offline')

    useEffect(() => {
        alert('Bem vindo de volta ao painel de controle')
    }, []
)

    return(
        <>
            <h4>Status atual é {status} </h4>

            <button onClick={() => setStatus('Onlinne')} > Ficar onlinne</button>
        </>
    )
}