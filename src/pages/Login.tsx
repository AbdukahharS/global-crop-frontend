import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../store/useAuth'
import LogoColor from '../assets/global-crop-logo-color.svg'
import AgrobankLogo from '../assets/agrobank-logo-green.png'
import ShieldStar from '../assets/icons/shield-star.svg'
import Danger from '../assets/icons/danger-circle.svg'

const Login = () => {
  const [error, setError] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const login = useAuth((state) => state.login)
  const navigate = useNavigate()

  const handleLogin = () => {
    if (username && password) {
      login()
      navigate('/')
    } else {
      setError(true)
    }
  }

  return (
    <div className='flex flex-col items-center justify-center h-screen bg-[#F8F8F8]'>
      <div>
        <div className='flex flex-row items-center justify-center gap-5'>
          <img src={LogoColor} alt='Global Crop Logo' />
          <h1 className='text-primary font-bold text-[32px]'>GLOBAL CROP</h1>
        </div>
        <h2 className='text-primary font-semibold text-2xl text-center mt-[50px] mb-[30px]'>
          Вход
        </h2>
        <form>
          <input
            type='text'
            placeholder='Username'
            className='w-md bg-white py-3 px-7 rounded-4xl block'
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete='username'
          />
          <input
            type='password'
            placeholder='Пароль'
            className='w-md bg-white py-3 px-7 rounded-4xl mt-5'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete='current-password'
          />
          {error && (
            <div className='flex flex-row items-center gap-1.5 text-red-600 text-sm mt-3.5'>
              <img src={Danger} alt='Danger' />
              Неверный пароль или username !
            </div>
          )}
          <button
            type='button'
            onClick={handleLogin}
            className='w-3xs bg-primary rounded-4xl text-white py-[7px] block mx-auto mt-[50px]'
          >
            Продолжить
          </button>
        </form>
        <img src={AgrobankLogo} alt='Agrobank Logo' className='mx-auto mt-64' />
      </div>
      <div className='w-[1px] h-[1px] bg-primary shadow-[0px_-15px_200px_130px_#2E7D32] top-[92px] absolute left-[82vw]'></div>
      <div className='w-[1px] h-[1px] bg-primary shadow-[0px_-15px_200px_130px_#2E7D32] top-[42px] absolute left-[18vw]'></div>
      <div className='w-[1px] h-[1px] bg-primary shadow-[0px_-15px_200px_130px_#2E7D32] bottom-[42px] absolute left-[84vw]'></div>
      <div className='w-[1px] h-[1px] bg-primary shadow-[0px_-15px_200px_130px_#2E7D32] bottom-[92px] absolute left-[4vw]'></div>
      <button className='py-[9px] border-primary border bg-white rounded-4xl flex flex-row px-9 gap-3 font-medium text-primary absolute bottom-28 right-28'>
        <img src={ShieldStar} alt='Shield Star' />
        Связаться с нами
      </button>
    </div>
  )
}

export default Login
