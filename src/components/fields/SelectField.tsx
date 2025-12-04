"use client";

import { FieldSchema } from "@/types/schema";
import { useForm } from "@/context/FormContext";

export default function SelectField({ field }: { field: FieldSchema }) {
  const { formData, setField, getError } = useForm();
  const error = getError(field.field);
  const hasError = !!error;

  if (field.display === "radio") {
    return (
      <div>
        <div className="flex flex-col gap-2">
          {field.options?.map((option) => (
            <label key={option} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                checked={formData[field.field] === option}
                onChange={() => setField(field.field, option)}
                className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-200 cursor-pointer"
              />
              <span className="text-gray-900">{option}</span>
            </label>
          ))}
        </div>
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>
    );
  }

  if (field.multiple) {
    const selected = (formData[field.field] as string[]) || [];
    return (
      <div>
        <div className="flex flex-col gap-2">
          {field.options?.map((option) => (
            <label key={option} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selected.includes(option)}
                onChange={() => {
                  if (selected.includes(option)) {
                    setField(
                      field.field,
                      selected.filter((x) => x !== option),
                    );
                  } else {
                    setField(field.field, [...selected, option]);
                  }
                }}
                className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-200 cursor-pointer"
              />
              <span className="text-gray-900">{option}</span>
            </label>
          ))}
        </div>
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>
    );
  }

  return (
    <div>
      <select
        value={(formData[field.field] as string) || ""}
        onChange={(e) => setField(field.field, e.target.value)}
        className={`w-full px-3 py-2 border-2 rounded-md transition-colors text-gray-900 ${
          hasError
            ? "border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-200"
            : "border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        } outline-none cursor-pointer`}
      >
        <option value="" className="text-gray-600">
          Select...
        </option>
        {field.options?.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
