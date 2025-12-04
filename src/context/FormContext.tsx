"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { FieldSchema, FormData, FormValue } from "@/types/schema";
import { validateForm, isFieldVisible, validateField } from "@/lib/validation";

interface FormContextValue {
  schema: FieldSchema[];
  formData: FormData;
  loading: boolean;
  showPreview: boolean;
  setField: (name: string, value: FormValue) => void;
  submit: () => boolean;
  openPreview: () => void;
  closePreview: () => void;
  reset: () => void;
  isVisible: (field: FieldSchema) => boolean;
  getError: (name: string) => string | undefined;
}

const FormContext = createContext<FormContextValue | null>(null);

export function FormProvider({ children }: { children: ReactNode }) {
  const [schema, setSchema] = useState<FieldSchema[]>([]);
  const [formData, setFormData] = useState<FormData>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [showPreview, setShowPreview] = useState(false);

  // Load the form schema when component mounts
  useEffect(() => {
    const loadSchema = async () => {
      try {
        const res = await fetch("https://mocki.io/v1/785fb08b-0435-4ba4-8dd4-17bb658262cd");
        const fields = await res.json();
        setSchema(fields);
      } catch (err) {
        console.error("Failed to load schema:", err);
      } finally {
        setLoading(false);
      }
    };

    loadSchema();
  }, []);

  const setField = (name: string, value: FormValue) => {
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };

      // Validate the field in real-time
      const field = schema.find((f) => f.field === name);
      if (field && isFieldVisible(field, updated)) {
        const error = validateField(updated[name], field);
        setErrors((prevErrors) => {
          if (error) {
            return { ...prevErrors, [name]: error };
          } else {
            const { [name]: _, ...rest } = prevErrors;
            return rest;
          }
        });
      }

      return updated;
    });
  };

  const submit = () => {
    const validationErrors = validateForm(formData, schema);
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const reset = () => {
    setFormData({});
    setErrors({});
    setShowPreview(false);
  };

  const contextValue: FormContextValue = {
    schema,
    formData,
    loading,
    showPreview,
    setField,
    submit,
    openPreview: () => setShowPreview(true),
    closePreview: () => setShowPreview(false),
    reset,
    isVisible: (field) => isFieldVisible(field, formData),
    getError: (name) => errors[name],
  };

  return <FormContext.Provider value={contextValue}>{children}</FormContext.Provider>;
}

export function useForm() {
  const context = useContext(FormContext);

  if (!context) {
    throw new Error("useForm must be used within FormProvider");
  }

  return context;
}
