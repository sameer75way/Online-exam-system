import {
  Stack,
  Typography,
  Button,
  Paper,
  Chip,
  CircularProgress,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import {
  useGetExamsQuery,
  useDeleteExamMutation,
} from "../api/examApi";

import CreateExamForm from "../components/CreateExamForm";
import ExamCard from "../components/ExamCard";
import { useState } from "react";
import { useAppSelector } from "../../../app/hooks";
import { useGetMyAttemptsQuery } from "../../attempt/api/attemptApi";

const styles = {
  mainStack: { maxWidth: 900, mx: "auto", mt: 4 },
  headerBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center" as const,
    gap: 0.5,
  },
  headerTitle: { fontWeight: 800, letterSpacing: "-0.5px" },
  headerSubtitle: { color: "text.secondary", fontSize: "0.95rem" },
  roleChip: { fontWeight: 800, letterSpacing: "0.5px", borderRadius: 1.5, mt: 2 },
  createExamPaper: {
    p: { xs: 3, md: 4 },
    borderRadius: 4,
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.05)",
    border: "1px solid rgba(0,0,0,0.02)",
    background: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(20px)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  createExamTitle: { fontWeight: 800, mb: 3, letterSpacing: "-0.5px", textAlign: "center" as const },
  emptyStatePaper: { 
    p: 6, 
    textAlign: "center" as const, 
    borderRadius: 4,
    background: "rgba(255, 255, 255, 0.6)",
    border: "1px dashed rgba(0,0,0,0.1)",
  },
};

export default function ExamListPage() {
  const { data, isLoading, isError } = useGetExamsQuery();
  const exams = data?.exams ?? [];
  const user = useAppSelector((state) => state.auth.user);
  const isAdmin = user?.role === "ADMIN";

  const { data: myAttemptsData } = useGetMyAttemptsQuery();
  const attemptedExamIds = new Set(
    (myAttemptsData?.attempts ?? []).map((attempt) =>
      typeof attempt.examId === "string" ? attempt.examId : (attempt.examId as { _id: string })?._id
    )
  );

  const [deleteExam] = useDeleteExamMutation();
  const [examToDelete, setExamToDelete] = useState<string | null>(null);

  const confirmDelete = async () => {
    if (!examToDelete) return;
    await deleteExam(examToDelete);
    setExamToDelete(null);
  };

  return (
    <Stack spacing={4} sx={styles.mainStack}>
      <Stack direction="column" justifyContent="center" alignItems="center">
        <Box sx={styles.headerBox}>
          <Typography variant="h4" sx={styles.headerTitle}>
            Exams Database
          </Typography>
          <Typography variant="body1" sx={styles.headerSubtitle}>
            {isAdmin ? "Create, structure, and manage the system's active exams." : "Browse available assessments and build your credentials."}
          </Typography>
        </Box>
        <Chip
          label={isAdmin ? "ADMIN" : "STUDENT"}
          color={isAdmin ? "primary" : "default"}
          variant={isAdmin ? "filled" : "outlined"}
          size="small"
          sx={styles.roleChip}
        />
      </Stack>

      {isAdmin && (
        <Paper elevation={0} sx={styles.createExamPaper}>
          <Typography variant="h5" sx={styles.createExamTitle}>
            Configure New Exam
          </Typography>
          <CreateExamForm />
        </Paper>
      )}

      {isLoading && (
        <Stack alignItems="center">
          <CircularProgress />
        </Stack>
      )}

      {isError && (
        <Typography color="error">Failed to load exams</Typography>
      )}

      {!isLoading && exams.length === 0 && (
        <Paper elevation={0} sx={styles.emptyStatePaper}>
          <Typography variant="h6" color="text.secondary" fontWeight={600}>
            No active exams available to browse right now.
          </Typography>
        </Paper>
      )}

      <Stack spacing={2}>
        {exams.map((exam) => (
          <ExamCard
            key={exam._id}
            exam={exam}
            isAdmin={isAdmin}
            hasAttempted={attemptedExamIds.has(exam._id)}
            onDeleteClick={setExamToDelete}
          />
        ))}
      </Stack>

      <Dialog
        open={Boolean(examToDelete)}
        onClose={() => setExamToDelete(null)}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this exam? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setExamToDelete(null)}>Cancel</Button>
          <Button onClick={confirmDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}