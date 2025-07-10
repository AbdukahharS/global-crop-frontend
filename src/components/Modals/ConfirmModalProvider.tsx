import { createContext, useCallback, useContext, useState } from 'react'
import { Modal } from './Modal'

type ConfirmOptions = {
  title?: string
  description?: string
  confirmText?: string
  cancelText?: string
}

type ConfirmContextType = (options: ConfirmOptions) => Promise<boolean>

const ConfirmContext = createContext<ConfirmContextType>(() =>
  Promise.resolve(false)
)

export const useConfirm = () => useContext(ConfirmContext)

export const ConfirmModalProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [options, setOptions] = useState<ConfirmOptions>({})
  const [resolver, setResolver] = useState<(result: boolean) => void>(
    () => () => {}
  )

  const confirm = useCallback((opts: ConfirmOptions) => {
    setOptions(opts)
    setIsOpen(true)
    return new Promise<boolean>((resolve) => {
      setResolver(() => resolve)
    })
  }, [])

  const handleClose = () => {
    setIsOpen(false)
    resolver(false)
  }

  const handleConfirm = () => {
    setIsOpen(false)
    resolver(true)
  }

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      <Modal isOpen={isOpen} onClose={handleClose} sm>
        <div className='flex flex-col gap-6 text-center'>
          <h2 className='text-2xl font-semibold text-gray-900'>
            {options.title || 'Are you sure?'}
          </h2>
          {options.description && (
            <p className='text-gray-600'>{options.description}</p>
          )}
          <div className='flex justify-center gap-4 mt-6'>
            <button
              className='px-6 py-2 text-sm rounded-full bg-gray-200 hover:bg-gray-300'
              onClick={handleClose}
            >
              {options.cancelText || 'Cancel'}
            </button>
            <button
              className='px-6 py-2 text-sm rounded-full bg-red-600 text-white hover:bg-red-700'
              onClick={handleConfirm}
            >
              {options.confirmText || 'Confirm'}
            </button>
          </div>
        </div>
      </Modal>
    </ConfirmContext.Provider>
  )
}
