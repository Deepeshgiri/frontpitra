import { useState } from 'react'

export function useConfirm() {
  const [isOpen, setIsOpen] = useState(false)
  const [config, setConfig] = useState({})
  const [resolvePromise, setResolvePromise] = useState(null)

  const confirm = (options = {}) => {
    return new Promise((resolve) => {
      setConfig({
        title: 'Confirm Action',
        message: 'Are you sure you want to proceed?',
        confirmText: 'Confirm',
        cancelText: 'Cancel',
        type: 'warning',
        ...options
      })
      setResolvePromise(() => resolve)
      setIsOpen(true)
    })
  }

  const handleConfirm = () => {
    resolvePromise(true)
    setIsOpen(false)
  }

  const handleCancel = () => {
    resolvePromise(false)
    setIsOpen(false)
  }

  return { confirm, isOpen, config, handleConfirm, handleCancel }
}

export default function ConfirmDialog({ isOpen, config, onConfirm, onCancel }) {
  if (!isOpen) return null

  const typeStyles = {
    warning: 'text-yellow-600',
    danger: 'text-red-600',
    info: 'text-blue-600'
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h3 className={`text-lg font-semibold mb-4 ${typeStyles[config.type] || typeStyles.warning}`}>
          {config.title}
        </h3>
        <p className="text-gray-600 mb-6">{config.message}</p>
        <div className="flex space-x-3 justify-end">
          <button
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            {config.cancelText}
          </button>
          <button
            onClick={onConfirm}
            className={`px-4 py-2 rounded-lg text-white ${
              config.type === 'danger' ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {config.confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}