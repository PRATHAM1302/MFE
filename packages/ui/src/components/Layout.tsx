import React from "react";
import { Box } from "@mui/material";
import { Header, HeaderProps } from "./Header";
import { Sidebar, SidebarProps } from "./Sidebar";

export interface LayoutProps {
  children: React.ReactNode;
  sidebarProps?: Omit<SidebarProps, "currentPath">;
  currentPath?: string;
  headerProps?: Omit<HeaderProps, "isAuthenticated">;
  isAuthenticated?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  sidebarProps,
  currentPath,
  headerProps,
  isAuthenticated = false,
}) => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header isAuthenticated={isAuthenticated} {...headerProps} />
      <Box sx={{ display: "flex", flex: 1 }}>
        <Sidebar currentPath={currentPath} {...sidebarProps} />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            backgroundColor: (theme) => theme.palette.grey[50],
            minHeight: "calc(100vh - 64px)",
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
};
