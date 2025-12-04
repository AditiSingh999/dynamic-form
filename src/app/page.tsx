'use client'

import { FormProvider } from '@/context/FormContext'
import DynamicForm from '@/components/DynamicForm'
import PreviewModal from '@/components/PreviewModal'

export default function Home() {
  return (
    <FormProvider>
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-xl mx-auto">
          {/* header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Registration Form</h1>
            <p className="text-gray-500 mt-1">Fill out the form below. Fields marked with * are required.</p>
          </div>

          {/* form card */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <DynamicForm />
          </div>

          {/* footer note */}
          <p className="text-center text-xs text-gray-400 mt-6">
            Your data is saved automatically as you type.
          </p>
        </div>

        {/* preview modal renders here when open */}
        <PreviewModal />
      </div>
    </FormProvider>
  )
}
