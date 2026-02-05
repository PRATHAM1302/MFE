import React, { useState } from "react";
import { Routes, Route, useNavigate, Link as RouterLink } from "react-router-dom";
import { Button, Input, Typography, Box, Paper, Container, Stack, Alert, Link } from "@mfe/ui";

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      // Handle login directly via localStorage
      const mockUser = {
        id: "1",
        email,
        name: email.split("@")[0],
        role: "user",
      };
      const mockToken = {
        accessToken: "mock_token_" + Date.now(),
      };
      localStorage.setItem("auth_token", mockToken.accessToken);
      localStorage.setItem("auth_user", JSON.stringify(mockUser));
      
      // Dispatch custom event to notify shell of login
      window.dispatchEvent(new CustomEvent("auth:login", { detail: { user: mockUser, token: mockToken } }));
      
      navigate("/dashboard");
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Paper elevation={3} sx={{ p: 4, width: "100%" }}>
          <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ mb: 3 }}>
            Sign In
          </Typography>
          <form onSubmit={handleSubmit}>
            <Stack spacing={3}>
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
              {error && <Alert severity="error">{error}</Alert>}
              <Button type="submit" variant="contained" size="large" fullWidth>
                Sign In
              </Button>
              <Box sx={{ textAlign: "center" }}>
                <Link component={RouterLink} to="/login/register">
                  <Typography variant="body2" color="primary">
                    Don't have an account? Register
                  </Typography>
                </Link>
              </Box>
            </Stack>
          </form>
        </Paper>
      </Box>
    </Container>
  );
};

const RegisterPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder registration logic
    navigate("/login");
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Paper elevation={3} sx={{ p: 4, width: "100%" }}>
          <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ mb: 3 }}>
            Create Account
          </Typography>
          <form onSubmit={handleSubmit}>
            <Stack spacing={3}>
              <Input
                label="Full Name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
              />
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="new-password"
              />
              <Button type="submit" variant="contained" size="large" fullWidth>
                Sign Up
              </Button>
              <Box sx={{ textAlign: "center" }}>
                <Link component={RouterLink} to="/login">
                  <Typography variant="body2" color="primary">
                    Already have an account? Sign In
                  </Typography>
                </Link>
              </Box>
            </Stack>
          </form>
        </Paper>
      </Box>
    </Container>
  );
};

const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    alert("Password reset link sent to your email");
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Paper elevation={3} sx={{ p: 4, width: "100%" }}>
          <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ mb: 3 }}>
            Reset Password
          </Typography>
          <form onSubmit={handleSubmit}>
            <Stack spacing={3}>
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
              <Button type="submit" variant="contained" size="large" fullWidth>
                Send Reset Link
              </Button>
            </Stack>
          </form>
        </Paper>
      </Box>
    </Container>
  );
};

const AuthRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
    </Routes>
  );
};

export default AuthRoutes;
