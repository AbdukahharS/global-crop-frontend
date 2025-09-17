import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../store/useAuth'
// import LogoColor from '../assets/global-crop-logo-color.svg'
import Agrobank from '../assets/login-agrobank.svg'
import GlobalCrop from '../assets/login-global-crop.svg'
import Danger from '../assets/icons/danger-circle.svg'
import { useTranslation } from 'react-i18next'
import bgImage from '../assets/login-bg.png'

const Login = () => {
  const { t } = useTranslation()
  const [error, setError] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const login = useAuth((state) => state.login)
  const navigate = useNavigate()

  const handleLogin = async () => {
    setError(false)

    if (username && password) {
      const success = await login({ username, password })

      if (success) {
        navigate('/')
      } else {
        setError(true)
      }
    } else {
      setError(true)
    }
  }

  return (
    <div
      className='flex flex-col items-center justify-center h-screen bg-[#ffffff] bg-no-repeat bg-center relative'
      style={{ backgroundImage: `url(${bgImage})`, backgroundSize: '100% 100%' }}
    >
      <div className='absolute bg-white w-[57vw] h-[50vh] top-1/2 left-1/2 -translate-y-[50%] -translate-x-1/2'></div>
      <img
        src={GlobalCrop}
        alt='Global Crop Logo'
        className='top-[70px] right-[50px] z-10 absolute'
      />
      <div className='z-10'>
        {/* <div className='flex flex-row items-center justify-center gap-5'>
          <img src={LogoColor} alt='Global Crop Logo' />
          <h1 className='text-primary font-bold text-[32px]'>
            {t('Login.globalCrop')}
          </h1>
        </div> */}
        <h2 className='text-primary font-semibold text-2xl text-center mb-[30px]'>
          {t('Login.loginTitle')}
        </h2>
        <form>
          <input
            type='text'
            placeholder={t('Login.usernamePlaceholder')}
            className='w-md bg-white py-3 px-7 rounded-4xl block'
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete='username'
          />
          <input
            type='password'
            placeholder={t('Login.passwordPlaceholder')}
            className='w-md bg-white py-3 px-7 rounded-4xl mt-5'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete='current-password'
          />
          {error && (
            <div className='flex flex-row items-center gap-1.5 text-red-600 text-sm mt-3.5'>
              <img src={Danger} alt='Danger' />
              {t('Login.errorMessage')}
            </div>
          )}
          <button
            type='button'
            onClick={handleLogin}
            className='w-3xs bg-primary rounded-4xl text-white py-[7px] block mx-auto mt-[50px]'
          >
            {t('Login.continueButton')}
          </button>
        </form>
        {/* <div className='mt-64 flex flex-row items-center gap-4 justify-center'>
          <img
            src={AgrobankLogo}
            alt='Agrobank Logo'
            className='w-16'
          />
          <h1 className='text-primary text-4xl font-bold'>Agrobank</h1>
        </div> */}
      </div>
      {/* <div className='w-[1px] h-[1px] bg-primary shadow-[0px_-15px_200px_130px_#2E7D32] top-[92px] absolute left-[82vw]'></div>
      <div className='w-[1px] h-[1px] bg-primary shadow-[0px_-15px_200px_130px_#2E7D32] top-[42px] absolute left-[18vw]'></div>
      <div className='w-[1px] h-[1px] bg-primary shadow-[0px_-15px_200px_130px_#2E7D32] bottom-[42px] absolute left-[84vw]'></div>
      <div className='w-[1px] h-[1px] bg-primary shadow-[0px_-15px_200px_130px_#2E7D32] bottom-[92px] absolute left-[4vw]'></div>
      <button className='py-[9px] border-primary border bg-white rounded-4xl flex flex-row px-9 gap-3 font-medium text-primary absolute bottom-28 right-28'>
        <img src={ShieldStar} alt='Shield Star' />
        {t('Login.contactUsButton')}
      </button> */}
      <img
        src={Agrobank}
        alt='Agrobank Logo'
        className='absolute bottom-[10vh] right-1/2 translate-x-1/2'
      />
    </div>
  )
}

export default Login
