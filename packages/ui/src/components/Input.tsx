import React from "react";
import { TextField, TextFieldProps } from "@mui/material";

export interface InputProps extends Omit<TextFieldProps, "variant"> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  variant = "outlined",
  fullWidth = true,
  ...props
}) => {
  return (
    <TextField
      label={label}
      variant={variant}
      fullWidth={fullWidth}
      error={!!error}
      helperText={error}
      {...props}
    />
  );
};
