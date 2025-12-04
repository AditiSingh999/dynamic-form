"use client";

import { FieldSchema } from "@/types/schema";
import { useForm } from "@/context/FormContext";

import TextField from "./fields/TextField";
import NumberField from "./fields/NumberField";
import SelectField from "./fields/SelectField";
import CheckboxField from "./fields/CheckboxField";
import DateField from "./fields/DateField";

interface Props {
  field: FieldSchema;
}

export default function FieldWrapper({ field }: Props) {
  const { isVisible } = useForm();

  if (!isVisible(field)) {
    return null;
  }

  return (
    <div className="mb-5">
      {field.type !== "checkbox" && (
        <label className="block mb-1 text-gray-900 font-medium">
          {field.label}
          {field.required && <span className="text-red-500">*</span>}
        </label>
      )}

      {field.type === "text" && <TextField field={field} />}
      {field.type === "number" && <NumberField field={field} />}
      {field.type === "select" && <SelectField field={field} />}
      {field.type === "checkbox" && <CheckboxField field={field} />}
      {field.type === "date" && <DateField field={field} />}
    </div>
  );
}
