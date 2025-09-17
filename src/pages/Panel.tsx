import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { useTranslation } from 'react-i18next'
import Widget from '../assets/icons/widget-color.svg'
import Trash from '../assets/icons/trash.svg'
import Dots from '../assets/icons/three-dot.svg'
import api from '../api/axios'
import { AddUserModal } from '../components/Modals/AddUserModal'
import { useAuth } from '../store/useAuth'
import { useConfirm } from '../components/Modals/ConfirmModalProvider'
import type { Region, District } from '../types'
import Loader from '../components/Loader'
import { processRegions, processDistricts } from '../utils/regions'

interface User {
  first_name: string
  last_name: string
  phone: string
  email: string
  region_id: number
  username: string
  district_id: number | null
}

const Panel = () => {
  const { t } = useTranslation()
  const [selected, setSelected] = useState<string[]>([])
  const [openMenuIndex, setOpenMenuIndex] = useState<number | null>(null)
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false)
  const [users, setUsers] = useState<User[]>([])
  const access_token = useAuth((state) => state.access_token)
  const [regions, setRegions] = useState<Region[]>([])
  const [districts, setDistricts] = useState<District[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const confirm = useConfirm()

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const res = await api.get('/users/', {
        headers: {
          Authorization: `Bearer ${access_token}`,
          // 'Accept-Language': i18n.language,
        },
      })

      setUsers(res.data.data)
    } catch (error) {
      console.error('Error fetching users:', error)
      toast.error(t('Panel.fetchUsersError'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const regionsRes = await api('/regions')
        const districtsRes = await api('/districts')

        setRegions(processRegions(regionsRes.data.data))
        setDistricts(processDistricts(districtsRes.data.data))
      } catch (error: any) {
        console.error(error)
        toast.error(error?.message || error)
      }
    }

    fetchData()
    fetchUsers()
  }, [])

  // Modified handleChange to work with usernames
  const handleChange = (username: string) => {
    if (selected.includes(username)) {
      setSelected(selected.filter((name) => name !== username))
    } else {
      setSelected([...selected, username])
    }
  }

  const toggleMenu = (index: number) => {
    setOpenMenuIndex((prev) => (prev === index ? null : index))
  }

  const handleDelete = async (user: User) => {
    setOpenMenuIndex(null)

    const confirmed = await confirm({
      title: t('Panel.deleteConfirmTitle'),
      description: t('Panel.deleteConfirmDescription', { username: user.username }),
      confirmText: t('Panel.delete'),
      cancelText: t('Panel.cancel'),
    })

    if (!confirmed) return

    const region = regions.find((region) => region.id === user.region_id)
    const district = districts.find(
      (district) => district.id === user.district_id
    )

    const url = user.district_id
      ? `/regions/${region?.soato}/districts/${district?.soato}/users/`
      : `/regions/${region?.soato}/users/`

    try {
      const res = await api.delete(url, {
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
      })

      if (res.status === 204) {
        toast.success(t('Panel.deleteSuccess', { username: user.username }))
        setUsers(users.filter((item) => item.username !== user.username))
        // Remove from selected if it was selected
        setSelected(selected.filter((name) => name !== user.username))
      } else {
        toast.warning(
          t('Panel.deleteUnexpectedResponse', { username: user.username, status: res.status })
        )
      }
    } catch (error: any) {
      if (error.response?.status === 404) {
        toast.error(t('Panel.deleteNotFound', { username: user.username }))
      } else {
        toast.error(
          t('Panel.deleteError', { username: user.username })
        )
      }
    }
  }

  // New function for deleting multiple selected users
  const handleDeleteSelected = async () => {
    if (selected.length === 0) {
      toast.info(t('Panel.selectUsersToDelete'))
      return
    }

    const confirmed = await confirm({
      title: t('Panel.deleteConfirmTitle'),
      description: t('Panel.deleteMultipleConfirm', { count: selected.length }),
      confirmText: t('Panel.delete'),
      cancelText: t('Panel.cancel'),
    })

    if (!confirmed) return

    let successfulDeletions = 0
    let failedDeletions = 0
    const usernamesToDelete = [...selected] // Create a copy to avoid issues during async operations

    for (const username of usernamesToDelete) {
      const user = users.find((u) => u.username === username)
      if (user) {
        const region = regions.find((r) => r.id === user.region_id)
        const district = districts.find((d) => d.id === user.district_id)

        const url = user.district_id
          ? `/regions/${region?.soato}/districts/${district?.soato}/users/`
          : `/regions/${region?.soato}/users/`

        try {
          const res = await api.delete(url, {
            headers: {
              Authorization: `Bearer ${access_token}`,
            },
          })
          if (res.status === 204) {
            successfulDeletions++
            // Remove the user from the local state immediately upon success
            setUsers((prevUsers) =>
              prevUsers.filter((u) => u.username !== username)
            )
          } else {
            failedDeletions++
            toast.warning(
              t('Panel.deleteUnexpectedResponse', { username, status: res.status })
            )
          }
        } catch (error: any) {
          failedDeletions++
          if (error.response?.status === 404) {
            toast.error(t('Panel.deleteNotFound', { username }))
          } else {
            toast.error(
              t('Panel.deleteError', { username })
            )
          }
        }
      } else {
        failedDeletions++
        toast.error(t('Panel.userNotFoundInList', { username }))
      }
    }

    if (successfulDeletions > 0) {
      toast.success(t('Panel.deleteMultipleSuccess', { count: successfulDeletions }))
    }
    if (failedDeletions > 0) {
      toast.error(t('Panel.deleteMultipleFailed', { count: failedDeletions }))
    }
    setSelected([]) // Clear selected after deletion attempt
  }

  return (
    <div className='pb-20 z-10'>
      <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-2xl'>
        <img src={Widget} alt='Pie Chart' />
        {t('Panel.title')}
      </div>
      <div className='flex flex-row justify-between items-center mt-11'>
        <div
          className={`flex flex-row items-center gap-7 transition-opacity duration-300 ${
            selected.length > 0 ? 'opacity-100' : 'opacity-0 -z-10'
          }`}
        >
          <button className='bg-white border border-primary py-3 px-14 rounded-full text-primary font-semibold'>
            {t('Panel.deactivate')}
          </button>
          {/* Connect to handleDeleteSelected */}
          <button
            className=' bg-red-500/10 py-3 px-14 rounded-full text-red-500 font-semibold flex flex-row items-center gap-2'
            onClick={handleDeleteSelected}
          >
            <img src={Trash} />
            {t('Panel.delete')}
          </button>
        </div>
        <button
          className='bg-primary py-3 px-14 rounded-full text-white font-semibold'
          onClick={() => setIsAddModalOpen(true)}
        >
          + {t('Panel.addUser')}
        </button>
      </div>
      <div className='flex flex-col gap-7 mt-10'>
        {loading ? (
          <Loader size={52} className='mx-auto mt-10' />
        ) : users.length ? (
          users?.map((item, ind) => (
            <div
              key={item.username} // Use username as key for better stability
              className='border border-primary py-5 px-8 rounded-full flex flex-row justify-between items-center'
            >
              <span className='relative w-5 h-5'>
                <input
                  type='checkbox'
                  name='user_selection'
                  checked={selected.includes(item.username)} // Check based on username
                  onChange={() => handleChange(item.username)} // Pass username to handleChange
                  className='appearance-none w-full h-full rounded-full border-2 border-primary checked:border-primary checked:bg-white cursor-pointer'
                />
                <span
                  className={`
                    pointer-events-none absolute top-1/2 left-1/2 w-2.5 h-2.5
                    rounded-full bg-primary transform -translate-x-1/2 -translate-y-1/2
                    transition-opacity duration-200 ease-in-out
                    ${
                      selected.includes(item.username)
                        ? 'opacity-100'
                        : 'opacity-0'
                    }
                  `}
                />
              </span>
              <span className='text-xl font-semibold'>
                {item.first_name} {item.last_name}
              </span>
              <span className='text-lg text-primary font-medium'>
                {item.username}
              </span>
              <span className='text-lg font-medium'>{item.phone}</span>
              <span className='text-lg font-medium text-primary'>
                {item.email}
              </span>
              <span className='text-lg font-medium min-w-44 text-center'>
                {regions.find((region: any) => region.id === item.region_id)
                  ?.name || ''}
                {item.district_id
                  ? '-' +
                    (districts.find(
                      (district: any) => district.id === item.district_id
                    )?.name || '')
                  : ''}
              </span>
              <div className='relative'>
                <button onClick={() => toggleMenu(ind)} className='w-5'>
                  <img src={Dots} className='h-[21.5px] mx-auto' />
                </button>

                {openMenuIndex === ind && (
                  <div className='absolute right-0 top-8 bg-white shadow-lg border border-gray-200 rounded-lg z-50 min-w-[150px]'>
                    <button className='w-full text-left px-4 py-2 hover:bg-gray-100 border-b border-primary text-primary font-medium'>
                      {t('Panel.edit')}
                    </button>
                    <button className='w-full text-left px-4 py-2 hover:bg-gray-100 border-b border-primary text-primary font-medium'>
                      {t('Panel.deactivate')}
                    </button>
                    <button
                      className='w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500 font-medium'
                      onClick={() => handleDelete(item)}
                    >
                      {t('Panel.delete')}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className='text-primary text-center mt-10 text-3xl font-semibold max-w-4xl mx-auto'>
            {t('Panel.emptyUserList')}
          </div>
        )}
      </div>
      {regions && districts && (
        <AddUserModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          regions={regions}
          districts={districts}
          fetchUsers={fetchUsers}
        />
      )}
    </div>
  )
}

export default Panel
