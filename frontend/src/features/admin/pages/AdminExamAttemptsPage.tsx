import { useParams } from "react-router-dom";
import { useGetExamAttemptsAdminQuery } from "../api/adminExamApi";
import {
  Stack,
  Typography,
  Paper,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";

export default function AdminExamAttemptsPage() {
  const { examId } = useParams<{ examId: string }>();
  const { data, isLoading } = useGetExamAttemptsAdminQuery(examId!);

  if (isLoading) {
    return (
      <Stack alignItems="center" mt={8}>
        <CircularProgress />
      </Stack>
    );
  }

  const attempts = data?.data?.attempts ?? [];

  return (
    <Stack spacing={4}>
      <Typography variant="h4" fontWeight={600}>
        Exam Attempts & Proctor Details
      </Typography>

      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Student</strong></TableCell>
              <TableCell><strong>Email</strong></TableCell>
              <TableCell><strong>Score</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Violations</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {attempts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No attempts found for this exam.
                </TableCell>
              </TableRow>
            ) : (
              attempts.map((attempt) => (
                <TableRow key={attempt.attemptId}>
                  <TableCell>{attempt.user.name}</TableCell>
                  <TableCell>{attempt.user.email}</TableCell>
                  <TableCell>{attempt.score ?? "-"}</TableCell>
                  <TableCell>
                    {attempt.submittedAt ? (
                      <Chip label="Submitted" color="success" size="small" />
                    ) : (
                      <Chip label="In Progress" color="warning" size="small" />
                    )}
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={`${attempt.violations} alerts`} 
                      color={attempt.violations > 0 ? "error" : "default"} 
                      size="small" 
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Stack>
  );
}
