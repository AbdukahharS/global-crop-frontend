import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../store/useAuth'
import AgrobankLogo from '../assets/agrobank-new.svg'
import Globe from '../assets/icons/globe.svg'
import Bell from '../assets/icons/bell.svg'
import DefaultUser from '../assets/default-user.svg'

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const { logout } = useAuth()
  const [langMenuOpen, setLangMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const globeRef = useRef<HTMLImageElement>(null)
  const userRef = useRef<HTMLImageElement>(null)
  const langMenuRef = useRef<HTMLDivElement>(null)
  const userMenuRef = useRef<HTMLDivElement>(null)

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        langMenuRef.current &&
        !langMenuRef.current.contains(e.target as Node) &&
        !globeRef.current?.contains(e.target as Node)
      ) {
        setLangMenuOpen(false)
      }

      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(e.target as Node) &&
        !userRef.current?.contains(e.target as Node)
      ) {
        setUserMenuOpen(false)
      }
    }

    if (langMenuOpen || userMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    } else {
      document.removeEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [langMenuOpen, userMenuOpen])

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng)
    localStorage.setItem('lang', lng)
    setLangMenuOpen(false)
  }

  const handleLogout = () => {
    logout()
    setUserMenuOpen(false)
  }

  return (
    <>
      <div className='fixed bg-[gradient] top-0 left-[300px] w-[calc(100vw-300px)] bg-[linear-gradient(206.02deg,#F8F8F8_72.9%,rgba(248,248,248,0)_100.26%)] h-[171px] z-[9]'></div>
      <nav className='fixed bg-primary top-[30px] left-[340px] w-[calc(100vw-380px)] text-white py-5 px-8 rounded-full z-10 flex items-center justify-between flex-row font-montserrat font-semibold text-[15px]'>
        <div className='flex items-center gap-3'>
          <img
            src={AgrobankLogo}
            alt='Agrobank Logo'
            className='w-12'
          />
          <h1 className='text-3xl hidden lg:inline'>Agrobank</h1>
        </div>
        <div className='min-w-1/2 flex items-center justify-between gap-4'>
          <div>
            <span className='hidden xl:inline'>
              {t('Navbar.activityPeriod')}
            </span>{' '}
            <span className='bg-accent/50 p-2.5 rounded-xl ml-3'>
              94 {t('Navbar.days')}
            </span>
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
            <img
              ref={userRef}
              src={DefaultUser}
              alt='Profile'
              onClick={() => setUserMenuOpen((prev) => !prev)}
              className='cursor-pointer'
            />

            {/* Language context menu */}
            {langMenuOpen && (
              <div
                ref={langMenuRef}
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

            {/* User context menu */}
            {userMenuOpen && (
              <div
                ref={userMenuRef}
                className='absolute top-full right-0 bg-white text-black rounded-md shadow-md w-32 p-2 z-50'
              >
                <button
                  className='w-full text-left px-4 py-2 hover:bg-gray-100 rounded text-red-600'
                  onClick={handleLogout}
                >
                  {t('Navbar.logout')}
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  )
}
