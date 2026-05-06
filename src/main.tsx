import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'


import './index.css'
import { Desafio12 } from './ExerciciosUseEffect/desafio12';


createRoot(document.getElementById('root')!).render(
  <StrictMode>  
      <Desafio12 />
  </StrictMode>,
)
