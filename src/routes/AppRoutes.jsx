import { BrowserRouter, Routes, Route } from "react-router-dom"

import Inicio from "../pages/Inicio"
import Cardapio from "../pages/Cardapio"
import Pagamento from "../pages/Pagamento"
import Bilhete from "../pages/Bilhete"
import Operador from "../pages/Operador"
import Painel from "../pages/Painel"

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/cardapio" element={<Cardapio />} />
        <Route path="/pagamento" element={<Pagamento />} />
        <Route path="/bilhete" element={<Bilhete />} />
        <Route path="/operador" element={<Operador />} />
        <Route path="/painel" element={<Painel />} />
      </Routes>
    </BrowserRouter>
  )
}