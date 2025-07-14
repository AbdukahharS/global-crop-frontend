import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import Widget from '../assets/icons/widget-color.svg'
import Trash from '../assets/icons/trash.svg'
import Dots from '../assets/icons/three-dot.svg'
import api from '../api/axios'
import { AddUserModal } from '../components/Modals/AddUserModal'
import { useAuth } from '../store/useAuth'
import { useConfirm } from '../components/Modals/ConfirmModalProvider'
import type { Region, District } from '../types'
import Loader from '../components/Loader'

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
      toast.error('Failed to fetch users.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const regionsRes = await api('/regions')
        const districtsRes = await api('/districts')

        setRegions(regionsRes.data.data)
        setDistricts(districtsRes.data.data)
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
      title: 'Это действие необратимо.',
      description: `Вы уверены, что хотите удалить пользователя ${user.username}?`,
      confirmText: 'Удалить',
      cancelText: 'Отмена',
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
        toast.success(`Пользователь ${user.username} успешно удален`)
        setUsers(users.filter((item) => item.username !== user.username))
        // Remove from selected if it was selected
        setSelected(selected.filter((name) => name !== user.username))
      } else {
        toast.warning(
          `Неожиданный ответ при удалении ${user.username}: ${res.status}`
        )
      }
    } catch (error: any) {
      if (error.response?.status === 404) {
        toast.error(`Пользователь ${user.username} не найден или уже удален`)
      } else {
        toast.error(
          `Произошла ошибка при удалении пользователя ${user.username}`
        )
      }
    }
  }

  // New function for deleting multiple selected users
  const handleDeleteSelected = async () => {
    if (selected.length === 0) {
      toast.info('Пожалуйста, выберите пользователей для удаления.')
      return
    }

    const confirmed = await confirm({
      title: 'Это действие необратимо.',
      description: `Вы уверены, что хотите удалить ${selected.length} выбранных пользователей?`,
      confirmText: 'Удалить',
      cancelText: 'Отмена',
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
              `Неожиданный ответ при удалении ${username}: ${res.status}`
            )
          }
        } catch (error: any) {
          failedDeletions++
          if (error.response?.status === 404) {
            toast.error(`Пользователь ${username} не найден или уже удален`)
          } else {
            toast.error(
              `Произошла ошибка при удалении пользователя ${username}`
            )
          }
        }
      } else {
        failedDeletions++
        toast.error(`Пользователь ${username} не найден в списке.`)
      }
    }

    if (successfulDeletions > 0) {
      toast.success(`${successfulDeletions} пользователей успешно удалено.`)
    }
    if (failedDeletions > 0) {
      toast.error(`${failedDeletions} пользователей не удалось удалить.`)
    }
    setSelected([]) // Clear selected after deletion attempt
  }

  return (
    <div className='pb-20 z-10'>
      <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-2xl'>
        <img src={Widget} alt='Pie Chart' />
        Панель управления
      </div>
      <div className='flex flex-row justify-between items-center mt-11'>
        <div
          className={`flex flex-row items-center gap-7 transition-opacity duration-300 ${
            selected.length > 0 ? 'opacity-100' : 'opacity-0 -z-10'
          }`}
        >
          <button className='bg-white border border-primary py-3 px-14 rounded-full text-primary font-semibold'>
            Деактивировать
          </button>
          {/* Connect to handleDeleteSelected */}
          <button
            className=' bg-red-500/10 py-3 px-14 rounded-full text-red-500 font-semibold flex flex-row items-center gap-2'
            onClick={handleDeleteSelected}
          >
            <img src={Trash} />
            Удалить
          </button>
        </div>
        <button
          className='bg-primary py-3 px-14 rounded-full text-white font-semibold'
          onClick={() => setIsAddModalOpen(true)}
        >
          + Добавить пользователя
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
                      Редактировать
                    </button>
                    <button className='w-full text-left px-4 py-2 hover:bg-gray-100 border-b border-primary text-primary font-medium'>
                      Деактивировать
                    </button>
                    <button
                      className='w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500 font-medium'
                      onClick={() => handleDelete(item)}
                    >
                      Удалить
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className='text-primary text-center mt-10 text-3xl font-semibold max-w-4xl mx-auto'>
            Список пользователей пуст. Пожалуйста, добавьте пользователей.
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
