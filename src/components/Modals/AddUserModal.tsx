// components/AddUserModal.tsx
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Modal } from './Modal'
import api from '../../api/axios'
import User from '../../assets/icons/user.svg'
import Map from '../../assets/icons/map-gray.svg'
import Phone from '../../assets/icons/phone.svg'
import Envelope from '../../assets/icons/envelope.svg'
import HandUp from '../../assets/icons/user-hand-up.svg'
import { useAuth } from '../../store/useAuth'
import { toast } from 'sonner'

interface Region {
  id: number
  name: string
  soato: string
  area: number
  cad_fix: string
}

interface District {
  id: number
  name: string
  soato: string
  area: number
  cad_fix: string
  region: number
}

interface AddUserModalProps {
  isOpen: boolean
  onClose: () => void
  regions: Region[]
  districts: District[]
  fetchUsers: () => void
}

export const AddUserModal = ({
  isOpen,
  onClose,
  regions,
  districts,
  fetchUsers,
}: AddUserModalProps) => {
  const { t } = useTranslation()
  const access_token = useAuth((state) => state.access_token)
  const [isStep2, setIsStep2] = useState(false)
  // Form states
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [username, setUsername] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [selectedRegionSoato, setSelectedRegionSoato] = useState('')
  const [selectedDistrictSoato, setSelectedDistrictSoato] = useState('')
  const [filteredDistricts, setFilteredDistricts] = useState<District[]>([])

  useEffect(() => {
    const selectedRegion: Region | undefined = regions.find(
      (region) => region.soato === selectedRegionSoato
    )
    setFilteredDistricts(
      districts?.filter(
        (district) =>
          district.region.toString() === (selectedRegion?.id?.toString() ?? '')
      ) || []
    )
  }, [selectedRegionSoato])

  const handleSubmit = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      toast.warning(t('AddUserModal.enterValidEmail'))
      return
    }

    if (password !== confirmPassword) {
      toast.warning(t('AddUserModal.passwordsDoNotMatch'))
      return
    }

    const userData = {
      first_name: firstName,
      last_name: lastName,
      username,
      phone,
      email,
      password,
    }

    const url = selectedDistrictSoato
      ? `/regions/${selectedRegionSoato}/districts/${selectedDistrictSoato}/users/`
      : `/regions/${selectedRegionSoato}/users/`

    try {
      await api.post(url, userData, {
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
      })
      fetchUsers()
      toast.success(t('AddUserModal.userAddedSuccess'))
      setIsStep2(false)
      onClose()
    } catch (err) {
      console.error(t('AddUserModal.userAddError') + ':', err)
      toast.error(t('AddUserModal.userAddError'))
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className='text-primary text-center font-semibold text-2xl'>
        {t('AddUserModal.title')}
      </h2>

      {!isStep2 ? (
        <div className='flex flex-row flex-wrap gap-x-10 gap-y-5 mt-11'>
          <div className='relative w-[calc(50%-20px)]'>
            <img src={User} className='absolute left-5 top-[9px]' />
            <input
              type='text'
              className='bg-white p-2 pl-12 rounded-full w-full'
              placeholder={t('AddUserModal.namePlaceholder')}
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>
          <div className='relative w-[calc(50%-20px)]'>
            <img src={Map} className='absolute left-5 top-[9px]' />
            <select
              className='bg-white p-2 pl-12 rounded-full w-full appearance-none'
              value={selectedRegionSoato}
              onChange={(e) => setSelectedRegionSoato(e.target.value)}
            >
              <option value='' disabled>
                {t('AddUserModal.selectRegion')}
              </option>
              {regions.map((region) => (
                <option key={region.id} value={region.soato}>
                  {region.name}
                </option>
              ))}
            </select>
          </div>
          <div className='relative w-[calc(50%-20px)]'>
            <img src={User} className='absolute left-5 top-[9px]' />
            <input
              type='text'
              className='bg-white p-2 pl-12 rounded-full w-full'
              placeholder={t('AddUserModal.lastNamePlaceholder')}
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
          <div className='relative w-[calc(50%-20px)]'>
            <img src={Map} className='absolute left-5 top-[9px]' />
            <select
              className='bg-white p-2 pl-12 rounded-full w-full appearance-none'
              disabled={!filteredDistricts.length}
              value={selectedDistrictSoato}
              onChange={(e) => setSelectedDistrictSoato(e.target.value)}
            >
              <option value='' disabled>
                {filteredDistricts.length
                  ? t('AddUserModal.selectDistrict')
                  : t('AddUserModal.selectRegionFirst')}
              </option>
              {filteredDistricts.map((district) => (
                <option key={district.id} value={district.soato}>
                  {district.name}
                </option>
              ))}
            </select>
          </div>
          <div className='relative w-[calc(50%-20px)]'>
            <img src={Phone} className='absolute left-5 top-[9px]' />
            <input
              type='text'
              className='bg-white p-2 pl-12 rounded-full w-full'
              placeholder={t('AddUserModal.phonePlaceholder')}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div className='relative w-[calc(50%-20px)]'>
            <img src={Envelope} className='absolute left-5 top-[9px]' />
            <input
              type='text'
              className='bg-white p-2 pl-12 rounded-full w-full'
              placeholder={t('AddUserModal.emailPlaceholder')}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button
            className='mt-11 bg-primary text-white font-medium py-1.5 px-16 rounded-full mx-auto block'
            onClick={() => setIsStep2(true)}
          >
            {t('AddUserModal.continue')}
          </button>
        </div>
      ) : (
        <div className='flex flex-col gap-y-5 mt-11 items-center justify-center'>
          <div className='relative w-[calc(50%-20px)] min-w-60'>
            <img src={HandUp} className='absolute left-5 top-[9px]' />
            <input
              type='text'
              className='bg-white p-2 pl-12 rounded-full w-full'
              placeholder={t('AddUserModal.nicknamePlaceholder')}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <input
            type='password'
            className='bg-white p-2 px-5 rounded-full w-[calc(50%-20px)] min-w-60'
            placeholder={t('AddUserModal.passwordPlaceholder')}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type='password'
            className='bg-white p-2 px-5 rounded-full w-[calc(50%-20px)] min-w-60'
            placeholder={t('AddUserModal.confirmPasswordPlaceholder')}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <div className='flex flex-row items-center w-[calc(50%-20px)] min-w-60 gap-5'>
            <button
              className='bg-white text-primary border border-primary font-medium py-1.5 rounded-full flex-1'
              onClick={() => setIsStep2(false)}
            >
              {t('AddUserModal.back')}
            </button>
            <button
              className='bg-primary text-white font-medium py-1.5 rounded-full flex-1'
              onClick={handleSubmit}
            >
              {t('AddUserModal.add')}
            </button>
          </div>
        </div>
      )}
    </Modal>
  )
}
