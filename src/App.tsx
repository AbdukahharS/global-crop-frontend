import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProtectedLayout from './components/ProtectedLayout'
// Pages
import Home from './pages/Home'
import Login from './pages/Login'
import Statistics from './pages/Statistics/Statistics'
import Crops from './pages/Statistics/Crops'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<ProtectedLayout />}>
          <Route path='/' element={<Home />} />
          <Route path='/statistics' element={<Statistics />} />
          <Route path='/statistics/crops' element={<Crops />} />
        </Route>
        <Route path='/login' element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
