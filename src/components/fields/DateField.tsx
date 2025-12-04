"use client";

import { FieldSchema } from "@/types/schema";
import { useForm } from "@/context/FormContext";

export default function DateField({ field }: { field: FieldSchema }) {
  const { formData, setField, getError } = useForm();
  const error = getError(field.field);
  const hasError = !!error;

  let minDate = field.minDate;
  if (minDate === "today") {
    minDate = new Date().toISOString().split("T")[0];
  }

  return (
    <div>
      <input
        type="date"
        value={(formData[field.field] as string) || ""}
        min={minDate}
        max={field.maxDate}
        onChange={(e) => setField(field.field, e.target.value)}
        className={`w-full px-3 py-2 border-2 rounded-md transition-colors text-gray-900 placeholder:text-gray-600 ${
          hasError
            ? "border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-200"
            : "border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        } outline-none`}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
