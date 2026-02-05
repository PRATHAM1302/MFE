import React from "react";
import { Typography as MuiTypography, TypographyProps as MuiTypographyProps } from "@mui/material";

export interface TypographyProps extends MuiTypographyProps {
  variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "body1" | "body2" | "caption";
  children: React.ReactNode;
}

export const Typography: React.FC<TypographyProps> = ({
  variant = "body1",
  children,
  ...props
}) => {
  return (
    <MuiTypography variant={variant} {...props}>
      {children}
    </MuiTypography>
  );
};
