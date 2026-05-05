import { useState } from "react"

export function Desafioseis(){

    const [passagensCompradas, setPassagens] = useState(false)



    return(
        <>
            <h2>Ola bem vindo a compra de passagens!!!</h2>
            <h3>Abaixo temos alguns de nossos preços disponiveis</h3>
            
            <button onClick={() => setPassagens(true)}  style={{alignItems: 'center', display: 'flex' ,width: '10rem'}} >Comprar passagens</button>

            <button onClick={() => setPassagens(false)} style={{alignItems: 'center', display: 'flex', width: '10rem'}}> Reiniciar estado</button>

            {passagensCompradas ? <p>Boa Viagem, sua passagem esta garantida</p> : <p>Monitorando passagens para Cantabria</p>}
            
        </>
    )
}