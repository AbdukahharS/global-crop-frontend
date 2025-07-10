import { useEffect } from 'react'
import ReactDOM from 'react-dom'
import X from '../../assets/icons/X.svg'

type ModalProps = {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  sm?: boolean
}

export const Modal = ({ isOpen, onClose, children, sm }: ModalProps) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return ReactDOM.createPortal(
    <div
      className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'
      onClick={onClose}
    >
      <div
        className={`bg-[#F9F9F9] rounded-[20px] shadow-lg p-14 relative max-w-5xl ${
          sm ? 'w-fit min-w-2xs' : 'w-10/12'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button className='absolute top-8 right-10' onClick={onClose}>
          <img src={X} />
        </button>
        {children}
      </div>
    </div>,
    document.body
  )
}
