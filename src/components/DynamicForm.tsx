"use client";

import { useForm } from "@/context/FormContext";
import FieldWrapper from "./FieldWrapper";

export default function DynamicForm() {
  const { schema, loading, submit, openPreview } = useForm();

  if (loading) {
    return <div>Loading...</div>;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const isValid = submit();
    if (isValid) {
      openPreview();
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {schema.map((field) => (
        <FieldWrapper key={field.field} field={field} />
      ))}
      <button
        type="submit"
        className="px-6 py-2 bg-gray-900 text-white rounded-md font-medium hover:bg-gray-800 transition-colors"
      >
        Submit
      </button>
    </form>
  );
}
