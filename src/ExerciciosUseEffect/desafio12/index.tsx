import {  useEffect, useState } from "react";

export function Desafio12(){

    const [resourceType, setResourceType] = useState<string>('products')

    const changeResourceType = (resourceType:string ) => {
        setResourceType(resourceType)
    };

    

    useEffect(() => {
        fetch(`https://fakestoreapi.com/${resourceType}`)
        .then(response => {
            if (!response.ok){
                throw new Error('ops rota nao encontrada');
            }
        return response.json();
        })   
        .then(data => console.log(data));
       
    }, [resourceType]);


    return(
        <>
            <div>
                <h1>{resourceType}</h1>
                <button onClick={() => changeResourceType('products')} >products</button>
                <button onClick={() => changeResourceType('users')} >users</button>
                <button onClick={() => changeResourceType('carts')} >carts</button>
                <button onClick={() => changeResourceType('profile')} >profile</button>
                
            </div>
        </>
    )
}