export type FieldType = 'text' | 'number' | 'select' | 'checkbox' | 'date';

export interface VisibleWhenCondition {
  field: string;
  equals?: string;
  notEquals?: string;
  in?: string[];
}

export interface FieldSchema {
  field: string;
  label: string;
  type: FieldType;
  required: boolean;
  placeholder?: string;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  minDate?: string;
  maxDate?: string;
  options?: string[];
  multiple?: boolean;
  display?: 'radio';
  default?: boolean | string;
  validation?: { pattern?: 'email' | 'phone' };
  visibleWhen?: VisibleWhenCondition;
}

export type FormValue = string | number | boolean | string[];
export type FormData = Record<string, FormValue>;
export type FormErrors = Record<string, string>;