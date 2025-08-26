import type { UseFormRegisterReturn } from "react-hook-form";

export type ContainerProps = {
  children: React.ReactNode;
  extraClasses?: string;
};

export type InputProps = {
  name: string;
  initialValue?: string;
  type: string;
  label?: string;
  disable?: boolean;
  placeholderText?: string;
  extraClasses?: string;
  parentClasses?: string;
  error?: string;
  register?: UseFormRegisterReturn;
};

export type OptimizedImageProps = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fit?:
    | "object-contain"
    | "object-cover"
    | "object-fill"
    | "object-none"
    | "object-scale-down";
  loading?: "lazy" | "eager";
  extraClasses?: string;
  onErrorFallbackSrc?: string;
};

export type ButtonProps = {
  children?: React.ReactNode;
  extraClasses?: string;
  type: "button" | "submit" | "reset";
  btnText: string;
  disable?: boolean;
  variant: "primary" | "secondary" | "";
  handleClick?: () => void;
};
