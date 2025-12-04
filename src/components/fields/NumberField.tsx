"use client";

import { FieldSchema } from "@/types/schema";
import { useForm } from "@/context/FormContext";

export default function NumberField({ field }: { field: FieldSchema }) {
  const { formData, setField, getError } = useForm();
  const error = getError(field.field);
  const hasError = !!error;

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setField(field.field, val === "" ? "" : Number(val));
  }

  return (
    <div>
      <input
        type="number"
        value={(formData[field.field] as number) ?? ""}
        placeholder={field.placeholder}
        min={field.min}
        max={field.max}
        onChange={handleChange}
        className={`w-full px-3 py-2 border-2 rounded-md text-gray-900 placeholder:text-gray-600 ${
          hasError
            ? "border-red-500 focus:border-red-600"
            : "border-gray-600 focus:border-blue-500"
        } outline-none`}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
