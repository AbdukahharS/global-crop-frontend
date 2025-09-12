import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import AgrobankLogo from '../assets/agrobank-logo-white.png'
import AgrobankLogoSmall from '../assets/agrobank-logo-white-small.png'
import Globe from '../assets/icons/globe.svg'
import Bell from '../assets/icons/bell.svg'
import DefaultUser from '../assets/default-user.svg'

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const [langMenuOpen, setLangMenuOpen] = useState(false)
  const globeRef = useRef<HTMLImageElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        !globeRef.current?.contains(e.target as Node)
      ) {
        setLangMenuOpen(false)
      }
    }

    if (langMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    } else {
      document.removeEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [langMenuOpen])

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng)
    localStorage.setItem('lang', lng)
    setLangMenuOpen(false)
  }

  return (
    <>
      <div className='fixed bg-[gradient] top-0 left-[300px] w-[calc(100vw-300px)] bg-[linear-gradient(206.02deg,#F8F8F8_72.9%,rgba(248,248,248,0)_100.26%)] h-[171px] z-[9]'></div>
      <nav className='fixed bg-primary top-[30px] left-[340px] w-[calc(100vw-380px)] text-white py-5 px-8 rounded-full z-10 flex items-center justify-between flex-row font-montserrat font-semibold text-[15px]'>
        <img
          src={AgrobankLogo}
          alt='Agrobank Logo'
          className='hidden xl:block'
        />
        <img
          src={AgrobankLogoSmall}
          className='xl:hidden'
          alt='Agrobank Logo'
        />
        <div className='min-w-1/2 flex items-center justify-between gap-4'>
          <div>
            <span className='hidden xl:inline'>{t('Navbar.activityPeriod')}</span>{' '}
            <span className='bg-accent/50 p-2.5 rounded-xl ml-3'>94 {t('Navbar.days')}</span>
          </div>
          <p>{t('Navbar.balanceId')} 1009784</p>
          <div className='flex items-center gap-6 xl:gap-10 relative'>
            <img
              ref={globeRef}
              src={Globe}
              alt='Change language'
              onClick={() => setLangMenuOpen((prev) => !prev)}
              className='cursor-pointer'
            />
            <img src={Bell} alt='Notifications' />
            <img src={DefaultUser} alt='Profile' />

            {/* Language context menu */}
            {langMenuOpen && (
              <div
                ref={menuRef}
                className='absolute top-10 right-20 bg-white text-black rounded-md shadow-md w-40 p-2 z-50'
              >
                <button
                  className='w-full text-left px-4 py-2 hover:bg-gray-100 rounded'
                  onClick={() => changeLanguage('uz')}
                >
                  {t('Navbar.uzbek')}
                </button>
                <button
                  className='w-full text-left px-4 py-2 hover:bg-gray-100 rounded'
                  onClick={() => changeLanguage('ru')}
                >
                  {t('Navbar.russian')}
                </button>
                <button
                  className='w-full text-left px-4 py-2 hover:bg-gray-100 rounded'
                  onClick={() => changeLanguage('uz-Cyrl')}
                >
                  {t('Navbar.uzbekCyrillic')}
                </button>
                <button
                  className='w-full text-left px-4 py-2 hover:bg-gray-100 rounded'
                  onClick={() => changeLanguage('en')}
                >
                  {t('Navbar.english')}
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  )
}
