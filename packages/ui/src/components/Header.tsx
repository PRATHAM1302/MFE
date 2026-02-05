import React from "react";
import { AppBar, Toolbar, Typography, Box, IconButton } from "@mui/material";
import { AccountCircle, Logout } from "@mui/icons-material";

export interface HeaderProps {
  user?: { name?: string; email?: string };
  isAuthenticated?: boolean;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ user, isAuthenticated, onLogout }) => {
  return (
    <AppBar position="static" elevation={1}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
          L&T Finance
        </Typography>
        {isAuthenticated && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <AccountCircle />
              <Typography variant="body2">{user?.name || "User"}</Typography>
            </Box>
            {onLogout && (
              <IconButton color="inherit" onClick={onLogout} size="small">
                <Logout />
              </IconButton>
            )}
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};
