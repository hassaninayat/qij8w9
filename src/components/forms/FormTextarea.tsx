import React from 'react';
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useForm } from "@/hooks/useForm";

interface FormTextareaProps {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
}

const FormTextarea: React.FC<FormTextareaProps> = ({
  label,
  name,
  placeholder = '',
  required = false,
  minLength,
  maxLength,
}) => {
  const { register, errors } = useForm();

  return (
    <div className="mb-4">
      <Label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label}
      </Label>
      <Textarea
        id={name}
        {...register(name, {
          required: required ? 'This field is required' : false,
          minLength: minLength ? { value: minLength, message: `Minimum length is ${minLength}` } : undefined,
          maxLength: maxLength ? { value: maxLength, message: `Maximum length is ${maxLength}` } : undefined,
        })}
        placeholder={placeholder}
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-yellow-500 sm:text-sm"
        aria-invalid={errors[name] ? 'true' : 'false'}
      />
      {errors[name] && (
        <p className="mt-2 text-sm text-red-600" role="alert">
          {errors[name].message}
        </p>
      )}
    </div>
  );
};

export default FormTextarea;