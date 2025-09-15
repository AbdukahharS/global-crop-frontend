import { Link } from 'react-router-dom'
import Logo from '../assets/global-crop-logo-white.svg'
import PieChart from '../assets/icons/pie-chart.svg'
import BarChart from '../assets/icons/bar-chart.svg'
import Cart from '../assets/icons/cart.svg'
import Document from '../assets/icons/document.svg'
// import Layers from '../assets/icons/layers.svg'
import UFO from '../assets/icons/ufo.svg'
import Virus from '../assets/icons/virus.svg'
import Map from '../assets/icons/map.svg'
import Panel from '../assets/icons/widget.svg'
import { useTranslation } from "react-i18next";

export const Sidebar = () => {
  const { t } = useTranslation();
  const links = [
    { name: t('Sidebar.statistics'), icon: PieChart, href: '/statistics' },
    { name: t('Sidebar.analysis'), icon: BarChart, href: '/analysis' },
    { name: t('Sidebar.map'), icon: Map, href: '/map' },
    // { name: 'SWOT-анализ', icon: Layers, href: '/swot-analysis' },
    { name: t('Sidebar.reports'), icon: Document, href: '/reports' },
    { name: t('Sidebar.yield'), icon: Cart, href: '/yield' },
    { name: t('Sidebar.diseases'), icon: Virus, href: '/diseases', soon: true },
    { name: t('Sidebar.dronetech'), icon: UFO, href: '/dronetech', soon: true },
    { name: t('Sidebar.panel'), icon: Panel, href: '/panel' },
  ]
  return (
    <aside className='w-[300px] bg-primary text-white h-screen rounded-r-[40px] rounded-br-[40px] px-8 py-9 fixed top-0 left-0'>
      <div className='flex items-center gap-4 text-[24px] font-bold mb-8'>
        <img src={Logo} alt='Global Crop Logo' /> GLOBAL CROP
      </div>
      <div className='mt-24'>
        {links.map((link, index) => (
          <Link
            key={index}
            to={link.href}
            className={`flex items-center gap-4  w-fit mb-6 text-lg font-medium hover:text-secondary transition-all duration-200 relative hover:scale-110 origin-left ${
              link.soon ? 'text-gray-400 cursor-not-allowed' : 'text-white'
            }`}
            onClick={(e) => {
              if (link.soon) {
                e.preventDefault()
              }
            }}
          >
            <img src={link.icon} alt={link.name} className='w-6 h-6' />
            {link.name}
            {link.soon && (
              <div className='absolute right-0 top-0 -translate-y-[10px] translate-x-[42px] text-[10px] font-semibold bg-accent/50 text-white py-0.5 px-2.5 rounded-full'>
                {t('Sidebar.soon')}
              </div>
            )}
          </Link>
        ))}
      </div>
    </aside>
  )
}