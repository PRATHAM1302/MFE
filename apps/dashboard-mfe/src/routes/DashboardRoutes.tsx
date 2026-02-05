import React from "react";
import { Routes, Route } from "react-router-dom";
import { Typography, Box, Grid, Card, CardContent, Paper, Avatar, AccountBalance, PendingActions } from "@mfe/ui";
import { useAuth } from "@mfe/core";

const DashboardHome: React.FC = () => {
  const { user } = useAuth();

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
        Dashboard
      </Typography>
      
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <Card elevation={2}>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Avatar sx={{ bgcolor: "primary.main", width: 56, height: 56 }}>
                  {user?.name?.charAt(0).toUpperCase() || "U"}
                </Avatar>
                <Box>
                  <Typography variant="h6" color="text.secondary">
                    Welcome back,
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {user?.name || "User"}!
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Card elevation={2}>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <AccountBalance sx={{ fontSize: 40, color: "primary.main" }} />
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Active Loans
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 600, color: "primary.main" }}>
                    0
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Card elevation={2}>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <PendingActions sx={{ fontSize: 40, color: "warning.main" }} />
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Pending Applications
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 600, color: "warning.main" }}>
                    0
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Paper elevation={2} sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom sx={{ mb: 2, fontWeight: 600 }}>
          Recent Activity
        </Typography>
        <Typography variant="body1" color="text.secondary">
          No recent activity to display.
        </Typography>
      </Paper>
    </Box>
  );
};

const ActivityPage: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
        Activity
      </Typography>
      <Paper elevation={2} sx={{ p: 3 }}>
        <Typography variant="body1" color="text.secondary">
          Activity feed will be displayed here.
        </Typography>
      </Paper>
    </Box>
  );
};

const ProfilePage: React.FC = () => {
  const { user } = useAuth();

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
        Profile
      </Typography>
      <Paper elevation={2} sx={{ p: 3, maxWidth: 600 }}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Name
            </Typography>
            <Typography variant="body1" sx={{ fontSize: "1.1rem" }}>
              {user?.name || "N/A"}
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Email
            </Typography>
            <Typography variant="body1" sx={{ fontSize: "1.1rem" }}>
              {user?.email || "N/A"}
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Role
            </Typography>
            <Typography variant="body1" sx={{ fontSize: "1.1rem" }}>
              {user?.role || "N/A"}
            </Typography>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

const DashboardRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<DashboardHome />} />
      <Route path="/activity" element={<ActivityPage />} />
      <Route path="/profile" element={<ProfilePage />} />
    </Routes>
  );
};

export default DashboardRoutes;
