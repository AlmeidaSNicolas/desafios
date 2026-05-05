import { useEffect, useState } from "react"

export function Desafio10(){

    const [carregando, setCarregando] = useState(true)

    const [rotasLiberadas, setRotas] = useState(0)

    useEffect(() => {
        setTimeout(() => {
            setCarregando(false)
            setRotas(5)
        }, 3000) 
    }, []
)

    return(
        <>
            {carregando ? <p>Estabelecendo conexao com satelite</p> : `Rotas de gelo mapeadas ${rotasLiberadas}`}
        
        </>
    )
}