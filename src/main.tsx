import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Desafio11 } from './ExerciciosUseEffect/desafio11'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Desafio11 />
  </StrictMode>,
)
