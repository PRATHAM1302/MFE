import React from "react";
import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import { Dashboard, AccountBalance, Home } from "@mui/icons-material";

export interface SidebarProps {
  currentPath?: string;
  onNavigate?: (path: string) => void;
  navItems?: Array<{ path: string; label: string; icon?: React.ReactNode }>;
}

const defaultNavItems = [
  { path: "/dashboard", label: "Dashboard", icon: <Dashboard /> },
  { path: "/loans", label: "Loans", icon: <AccountBalance /> },
];

export const Sidebar: React.FC<SidebarProps> = ({
  currentPath = "",
  onNavigate,
  navItems = defaultNavItems,
}) => {
  const isActive = (path: string) => currentPath.startsWith(path);

  const handleClick = (path: string) => {
    if (onNavigate) {
      onNavigate(path);
    }
  };

  return (
    <Box
      sx={{
        width: 280,
        bgcolor: "background.paper",
        borderRight: 1,
        borderColor: "divider",
        minHeight: "calc(100vh - 64px)",
      }}
    >
      <List>
        {navItems.map((item) => (
          <ListItem key={item.path} disablePadding>
            <ListItemButton
              selected={isActive(item.path)}
              onClick={() => handleClick(item.path)}
              sx={{
                "&.Mui-selected": {
                  backgroundColor: "primary.main",
                  color: "primary.contrastText",
                  "&:hover": {
                    backgroundColor: "primary.dark",
                  },
                  "& .MuiListItemIcon-root": {
                    color: "primary.contrastText",
                  },
                },
              }}
            >
              {item.icon && <ListItemIcon>{item.icon}</ListItemIcon>}
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
};
