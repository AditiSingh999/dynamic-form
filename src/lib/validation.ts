import { FieldSchema, FormData, FormValue, FormErrors } from '@/types/schema';

export function validateField(value: FormValue | undefined, field: FieldSchema): string | null {
  if (field.required) {
    if (field.type === 'checkbox' && value !== true) return 'This field is required';
    if (!value || (typeof value === 'string' && !value.trim())) return 'This field is required';
  }

  if (!value || (typeof value === 'string' && !value.trim())) return null;

  const str = String(value);

  if (field.minLength && str.length < field.minLength) return `Minimum ${field.minLength} characters`;
  if (field.maxLength && str.length > field.maxLength) return `Maximum ${field.maxLength} characters`;

  if (field.type === 'number') {
    const num = Number(value);
    if (isNaN(num)) return 'Invalid number';
    if (field.min !== undefined && num < field.min) return `Minimum ${field.min}`;
    if (field.max !== undefined && num > field.max) return `Maximum ${field.max}`;
  }

  if (field.type === 'date') {
    const date = new Date(str);
    
    if (field.minDate) {
      const minDate = field.minDate === 'today' ? new Date() : new Date(field.minDate);
      minDate.setHours(0, 0, 0, 0);
      if (date < minDate) return 'Date is too early';
    }
    
    if (field.maxDate && date > new Date(field.maxDate)) return 'Date is too late';
  }

  if (field.validation?.pattern === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str)) {
    return 'Invalid email';
  }

  if (field.validation?.pattern === 'phone' && !/^[\d\s\-+]{10,15}$/.test(str)) {
    return 'Invalid phone';
  }

  return null;
}

export function isFieldVisible(field: FieldSchema, formData: FormData): boolean {
  if (!field.visibleWhen) return true;

  const { field: fieldName, equals, notEquals, in: inArray } = field.visibleWhen;
  const value = formData[fieldName];

  if (equals !== undefined) return value === equals;
  if (notEquals !== undefined) return value !== notEquals;
  if (inArray) return inArray.includes(value as string);

  return true;
}

export function validateForm(formData: FormData, schema: FieldSchema[]): FormErrors {
  const errors: FormErrors = {};

  schema.forEach(field => {
    if (!isFieldVisible(field, formData)) return;
    
    const error = validateField(formData[field.field], field);
    if (error) errors[field.field] = error;
  });

  return errors;
}

export function getFirstError(errors: FormErrors, schema: FieldSchema[]): string | null {
  for (const field of schema) {
    if (errors[field.field]) return field.field;
  }
  return null;
}