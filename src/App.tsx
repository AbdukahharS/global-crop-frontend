import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProtectedLayout from './components/ProtectedLayout'
// Pages
// import Home from './pages/Home'
import Login from './pages/Login'
import Statistics from './pages/Statistics/Statistics'
import Crops from './pages/Statistics/Crops'
import Farmer from './pages/Statistics/Farmer'
import Analysis from './pages/Analysis/Analysis'
import RegionAnalysis from './pages/Analysis/Region'
import Map from './pages/Map/Map'
import FarmerMap from './pages/Map/Farmer'
import Reports from './pages/Reports'
import Yield from './pages/Yield'
import Panel from './pages/Panel'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<ProtectedLayout />}>
          <Route path='/' element={<Statistics />} />
          <Route path='/statistics' element={<Statistics />} />
          <Route path='/statistics/crops' element={<Crops />} />
          <Route path='/statistics/crops/farmer' element={<Farmer />} />
          <Route path='/analysis' element={<Analysis />} />
          <Route path='/analysis/region' element={<RegionAnalysis />} />
          <Route path='/map' element={<Map />} />
          <Route path='/map/farmer' element={<FarmerMap />} />
          <Route path='/reports' element={<Reports />} />
          <Route path='/yield' element={<Yield />} />
          <Route path='/panel' element={<Panel />} />
        </Route>
        <Route path='/login' element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
