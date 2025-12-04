"use client";

import { FieldSchema } from "@/types/schema";
import { useForm } from "@/context/FormContext";

export default function CheckboxField({ field }: { field: FieldSchema }) {
  const { formData, setField, getError } = useForm();
  const error = getError(field.field);

  return (
    <div>
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={formData[field.field] === true}
          onChange={() => setField(field.field, !formData[field.field])}
          className={`w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-200 cursor-pointer ${
            error ? "border-red-500" : ""
          }`}
        />
        <span className="text-gray-900">{field.label}</span>
        {field.required && <span className="text-red-500">*</span>}
      </label>
      {error && <p className="text-red-500 text-sm mt-1 ml-6">{error}</p>}
    </div>
  );
}
