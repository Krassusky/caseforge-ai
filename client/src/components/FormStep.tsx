import type { ReactNode } from 'react';

interface FormStepProps {
  title: string;
  description: string;
  children: ReactNode;
}

export default function FormStep({ title, description, children }: FormStepProps) {
  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-text-primary">{title}</h2>
        <p className="mt-2 text-text-secondary">{description}</p>
      </div>
      <div className="space-y-6">{children}</div>
    </div>
  );
}

interface FieldProps {
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}

export function Field({ label, error, required, children }: FieldProps) {
  return (
    <div>
      <label className="label mb-2 block">
        {label}
        {required && <span className="ml-1 text-danger">*</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-sm text-danger">{error}</p>}
    </div>
  );
}

export const inputClassName =
  'w-full rounded-lg border border-border bg-background px-4 py-3 text-text-primary placeholder:text-text-secondary/50 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20';

export const selectClassName = inputClassName;

export const textareaClassName = `${inputClassName} min-h-[120px] resize-y`;
