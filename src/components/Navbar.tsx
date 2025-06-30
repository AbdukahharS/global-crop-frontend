import AgrobankLogo from '../assets/agrobank-logo-white.png'
import Globe from '../assets/icons/globe.svg'
import Bell from '../assets/icons/bell.svg'
import DefaultUser from '../assets/default-user.svg'

export default function Navbar() {
  return (
    <>
      <div className='fixed bg-[gradient] top-0 left-[345px] w-[calc(100vw-345px)] bg-[linear-gradient(206.02deg,#F8F8F8_72.9%,rgba(248,248,248,0)_100.26%)] h-[171px] z-[9]'></div>
      <nav className='fixed bg-primary top-[30px] left-[385px] w-[calc(100vw-425px)] text-white py-5 px-8 rounded-full z-10 flex items-center justify-between flex-row font-montserrat font-semibold text-[15px]'>
        <img src={AgrobankLogo} alt='Agrobank Logo' />
        <div className='min-w-1/2 flex items-center justify-between'>
          <div>
            Период активности{' '}
            <span className='bg-accent/50 p-2.5 rounded-xl ml-3'>94 дня</span>
          </div>
          <p>Balans ID 1009784</p>
          <div className='flex items-center gap-10'>
            <img src={Globe} alt='Change language' />
            <img src={Bell} alt='Notifications' />
            <img src={DefaultUser} alt='Profile' />
          </div>
        </div>
      </nav>
    </>
  )
}
