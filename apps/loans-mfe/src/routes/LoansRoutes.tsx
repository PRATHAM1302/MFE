import React, { useState } from "react";
import { Routes, Route, useParams, useNavigate } from "react-router-dom";
import {
  Typography,
  Button,
  Input,
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Stack,
  Grid,
  Add,
  Visibility,
} from "@mfe/ui";

interface Loan {
  id: string;
  amount: number;
  status: string;
  type: string;
  applicationDate: string;
}

const LoansList: React.FC = () => {
  const [loans] = useState<Loan[]>([
    {
      id: "1",
      amount: 50000,
      status: "Active",
      type: "Personal Loan",
      applicationDate: "2024-01-15",
    },
    {
      id: "2",
      amount: 100000,
      status: "Pending",
      type: "Home Loan",
      applicationDate: "2024-02-01",
    },
  ]);
  const navigate = useNavigate();

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          Loans
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate("/loans/apply")}
        >
          Apply for Loan
        </Button>
      </Box>

      <TableContainer component={Paper} elevation={2}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>Loan ID</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Type</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Amount</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Application Date</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loans.map((loan) => (
              <TableRow key={loan.id} hover>
                <TableCell>{loan.id}</TableCell>
                <TableCell>{loan.type}</TableCell>
                <TableCell>₹{loan.amount.toLocaleString()}</TableCell>
                <TableCell>
                  <Chip
                    label={loan.status}
                    color={loan.status === "Active" ? "success" : "warning"}
                    size="small"
                  />
                </TableCell>
                <TableCell>{loan.applicationDate}</TableCell>
                <TableCell>
                  <Button
                    size="small"
                    startIcon={<Visibility />}
                    onClick={() => navigate(`/loans/${loan.id}`)}
                  >
                    View Details
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

const LoanDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [loan] = useState<Loan | null>({
    id: id || "1",
    amount: 50000,
    status: "Active",
    type: "Personal Loan",
    applicationDate: "2024-01-15",
  });

  if (!loan) {
    return <Typography>Loan not found</Typography>;
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
        Loan Details
      </Typography>
      <Paper elevation={2} sx={{ p: 3, maxWidth: 600 }}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Loan ID
            </Typography>
            <Typography variant="body1" sx={{ fontSize: "1.1rem" }}>
              {loan.id}
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Type
            </Typography>
            <Typography variant="body1" sx={{ fontSize: "1.1rem" }}>
              {loan.type}
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Amount
            </Typography>
            <Typography variant="body1" sx={{ fontSize: "1.1rem", fontWeight: 600 }}>
              ₹{loan.amount.toLocaleString()}
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Status
            </Typography>
            <Chip
              label={loan.status}
              color={loan.status === "Active" ? "success" : "warning"}
            />
          </Grid>
          <Grid item xs={12}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Application Date
            </Typography>
            <Typography variant="body1" sx={{ fontSize: "1.1rem" }}>
              {loan.applicationDate}
            </Typography>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

const ApplyLoan: React.FC = () => {
  const [formData, setFormData] = useState({
    type: "",
    amount: "",
    purpose: "",
  });
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    alert("Loan application submitted successfully!");
    navigate("/loans");
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
        Apply for Loan
      </Typography>
      <Paper elevation={2} sx={{ p: 3, maxWidth: 600 }}>
        <form onSubmit={handleSubmit}>
          <Stack spacing={3}>
            <Input
              label="Loan Type"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              placeholder="e.g., Personal Loan, Home Loan"
              required
            />
            <Input
              label="Amount"
              type="number"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              placeholder="Enter loan amount"
              required
            />
            <Input
              label="Purpose"
              multiline
              rows={4}
              value={formData.purpose}
              onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
              required
            />
            <Stack direction="row" spacing={2}>
              <Button type="submit" variant="contained">
                Submit Application
              </Button>
              <Button type="button" variant="outlined" onClick={() => navigate("/loans")}>
                Cancel
              </Button>
            </Stack>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
};

const LoansRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<LoansList />} />
      <Route path="/apply" element={<ApplyLoan />} />
      <Route path="/:id" element={<LoanDetails />} />
    </Routes>
  );
};

export default LoansRoutes;
