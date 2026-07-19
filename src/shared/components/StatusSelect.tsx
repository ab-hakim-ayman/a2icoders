"use client";
import { Select } from "./Select";
type StatusSelectProps = {
  value?: string;
  onChange?: (value: string) => void;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
};

export function StatusSelect({
  value,
  onChange,
  name,
  required,
  disabled,
  className,
}: StatusSelectProps) {
  const options = [
    { label: " D R A F T", value: "DRAFT" },
    { label: " P U B L I S H E D", value: "PUBLISHED" },
    { label: " A R C H I V E D", value: "ARCHIVED" },
  ];

  return (
    <Select
      name={name}
      options={options}
      value={value}
      onValueChange={onChange}
      required={required}
      disabled={disabled}
      className={className}
      placeholder="Status"
    />
  );
}
