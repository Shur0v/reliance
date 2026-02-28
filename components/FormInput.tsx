import React from 'react';
import { useFormContext } from 'react-hook-form';

interface FormInputProps {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  textarea?: boolean;
}

export default function FormInput({ name, label, type = 'text', placeholder, required, textarea }: FormInputProps) {
  const { register, formState: { errors } } = useFormContext();
  const error = errors[name];

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-bold text-slate-700 uppercase tracking-widest">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      {textarea ? (
        <textarea
          id={name}
          placeholder={placeholder}
          rows={4}
          className={`px-4 py-3 rounded-xl border ${error ? 'border-red-500' : 'border-slate-200'} focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none`}
          {...register(name, { required: required ? 'This field is required' : false })}
        />
      ) : (
        <input
          id={name}
          type={type}
          placeholder={placeholder}
          className={`px-4 py-3 rounded-xl border ${error ? 'border-red-500' : 'border-slate-200'} focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all`}
          {...register(name, { required: required ? 'This field is required' : false })}
        />
      )}
      {error && <span className="text-xs text-red-500 font-medium">{error.message as string}</span>}
    </div>
  );
}
