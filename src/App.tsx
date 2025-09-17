import { BrowserRouter, Routes, Route } from 'react-router-dom'
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { Toaster } from 'sonner'
import ProtectedLayout from './components/ProtectedLayout'
import { ConfirmModalProvider } from './components/Modals/ConfirmModalProvider'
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
// Languages
import uz from './assets/locales/uz.json'
import uz_cyrillic from './assets/locales/uz-cyrillic.json'
import ru from './assets/locales/ru.json'
import en from './assets/locales/en.json'

const defLanguage = localStorage.getItem('lang')

i18n.use(initReactI18next).init({
  resources: {
    uz: {
      translation: uz,
    },
    ru: {
      translation: ru,
    },
    'uz-Cyrl': {
      translation: uz_cyrillic
    },
    en: {
      translation: en,
    }
  },
  lng: defLanguage || 'uz',
  fallbackLng: 'uz',

  interpolation: {
    escapeValue: false,
  },
})

function App() {
  return (
    <ConfirmModalProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<ProtectedLayout />}>
            <Route path='/' element={<Statistics />} />
            <Route path='/statistics' element={<Statistics />} />
            <Route path='/statistics/crops/' element={<Crops />} />
            <Route path='/statistics/crops/:id' element={<Crops />} />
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
        <Toaster richColors />
      </BrowserRouter>
    </ConfirmModalProvider>
  )
}

export default App
