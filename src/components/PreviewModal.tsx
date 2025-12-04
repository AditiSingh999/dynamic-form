'use client'

import { useForm } from '@/context/FormContext'

export default function PreviewModal() {
  const { schema, formData, showPreview, closePreview, reset } = useForm()

  if (!showPreview) {
    return null
  }

  function handleConfirm() {
    alert('Form submitted!')
    reset()
    closePreview()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg p-6 max-w-lg w-full">
        <h2 className="text-xl mb-4">Review Submission</h2>

        <div className="mb-6">
          {schema.map(field => (
            <div key={field.field}>
              {field.label}: {String(formData[field.field] || '—')}
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <button onClick={closePreview} className="flex-1 py-2 border rounded">
            Back
          </button>
          <button onClick={handleConfirm} className="flex-1 py-2 bg-green-600 text-white rounded">
            Confirm
          </button>
        </div>
      </div>
    </div>
  )
}