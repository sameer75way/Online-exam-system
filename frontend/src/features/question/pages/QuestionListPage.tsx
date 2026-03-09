import { Stack, Typography, Paper, Button, Chip, Box, CircularProgress, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from "@mui/material";
import QuizIcon from "@mui/icons-material/Quiz";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
  useGetQuestionsByExamQuery,
  useDeleteQuestionMutation,
} from "../api/questionApi";

import CreateQuestionForm from "../components/CreateQuestionForm";
import QuestionListItem from "../components/QuestionListItem";
import { useAppSelector } from "../../../app/hooks";

export default function QuestionListPage() {
  const { examId } = useParams();
  const user = useAppSelector((state) => state.auth.user);
  const isAdmin = user?.role === "ADMIN";

  const { data, isLoading } = useGetQuestionsByExamQuery(examId!);
  const [deleteQuestion] = useDeleteQuestionMutation();
  const [questionToDelete, setQuestionToDelete] = useState<string | null>(null);

  const confirmDelete = async () => {
    if (!questionToDelete) return;
    await deleteQuestion(questionToDelete);
    setQuestionToDelete(null);
  };

  const questions = data?.questions ?? [];
  const navigate = useNavigate();

  useEffect(() => {
    if (isAdmin && !isLoading && questions.length === 0) {
      const handleBeforeUnload = (e: BeforeUnloadEvent) => {
        e.preventDefault();
        e.returnValue = "You must add at least one question before leaving.";
      };
      window.addEventListener("beforeunload", handleBeforeUnload);
      return () => window.removeEventListener("beforeunload", handleBeforeUnload);
    }
  }, [isAdmin, isLoading, questions.length]);

  const handleFinish = () => {
    if (questions.length === 0) {
      toast.error("You must add at least one question to complete setup.");
      return;
    }
    toast.success("Exam setup completed successfully!");
    navigate("/exams");
  };

  return (
    <Stack spacing={4} sx={{ maxWidth: 900, mx: "auto", mt: 4 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="h4" fontWeight={800} letterSpacing="-0.5px">
            Questions
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {isAdmin
              ? `Manage questions for this exam (${questions.length} total)`
              : `${questions.length} questions in this exam`}
          </Typography>
        </Box>
        <Stack direction="row" spacing={2} alignItems="center">
          <Chip
            icon={<QuizIcon fontSize="small" />}
            label={`${questions.length} Questions`}
            color="primary"
            variant="outlined"
          />
          {isAdmin && (
            <Button
              variant="contained"
              color={questions.length > 0 ? "success" : "inherit"}
              onClick={handleFinish}
              sx={{ borderRadius: 2, fontWeight: 700 }}
            >
              Finish Setup
            </Button>
          )}
        </Stack>
      </Stack>

      {isAdmin && (
        <Paper
          sx={{
            p: 3,
            borderRadius: 3,
            border: "1px solid",
            borderColor: "secondary.light",
            background: "rgba(118,75,162,0.04)",
          }}
        >
          <Typography variant="h6" fontWeight={600} mb={2}>
            Add Question
          </Typography>
          <CreateQuestionForm examId={examId!} />
        </Paper>
      )}

      {isLoading && (
        <Stack alignItems="center">
          <CircularProgress />
        </Stack>
      )}

      {!isLoading && questions.length === 0 && (
        <Paper sx={{ p: 4, textAlign: "center", borderRadius: 3 }}>
          <Typography color="text.secondary">
            No questions yet.{isAdmin ? " Add the first one above." : ""}
          </Typography>
        </Paper>
      )}

      <Stack spacing={2}>
        {questions.map((question, index) => (
          <QuestionListItem
            key={question._id}
            question={question}
            index={index}
            isAdmin={isAdmin}
            onDelete={setQuestionToDelete}
          />
        ))}
      </Stack>

      <Dialog
        open={Boolean(questionToDelete)}
        onClose={() => setQuestionToDelete(null)}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this question? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setQuestionToDelete(null)}>Cancel</Button>
          <Button onClick={confirmDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}