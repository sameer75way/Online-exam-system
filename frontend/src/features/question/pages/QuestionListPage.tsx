import { Stack, Typography, Paper, Button, Chip, Box, CircularProgress } from "@mui/material";
import QuizIcon from "@mui/icons-material/Quiz";

import { useParams } from "react-router-dom";

import {
  useGetQuestionsByExamQuery,
  useDeleteQuestionMutation,
} from "../api/questionApi";

import CreateQuestionForm from "../components/CreateQuestionForm";
import { useAppSelector } from "../../../app/hooks";

export default function QuestionListPage() {
  const { examId } = useParams();
  const user = useAppSelector((state) => state.auth.user);
  const isAdmin = user?.role === "ADMIN";

  const { data, isLoading } = useGetQuestionsByExamQuery(examId!);
  const [deleteQuestion] = useDeleteQuestionMutation();

  const questions = data?.questions ?? [];

  return (
    <Stack spacing={4} mt={2}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Questions
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {isAdmin
              ? `Manage questions for this exam (${questions.length} total)`
              : `${questions.length} questions in this exam`}
          </Typography>
        </Box>
        <Chip
          icon={<QuizIcon fontSize="small" />}
          label={`${questions.length} Questions`}
          color="primary"
          variant="outlined"
        />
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
        {questions.map((q, index) => (
          <Paper
            key={q._id}
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: 1,
              borderLeft: "4px solid",
              borderColor: "secondary.main",
              transition: "all 0.2s ease",
              "&:hover": { boxShadow: 4 },
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
              <Box flex={1} mr={2}>
                <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                  <Chip
                    label={`Q${index + 1}`}
                    size="small"
                    color="secondary"
                    sx={{ fontWeight: 700, minWidth: 40 }}
                  />
                  <Chip
                    label={q.type}
                    size="small"
                    variant="outlined"
                    color={q.type === "MCQ" ? "primary" : "default"}
                  />
                  <Chip
                    label={`${q.marks} mark${q.marks !== 1 ? "s" : ""}`}
                    size="small"
                    variant="outlined"
                  />
                </Stack>

                <Typography fontWeight={600} mb={q.options?.length ? 1 : 0}>
                  {q.question}
                </Typography>

                {q.options && q.options.length > 0 && (
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    {q.options.map((opt) => (
                      <Chip
                        key={opt}
                        label={opt}
                        size="small"
                        variant="outlined"
                        color={isAdmin && opt === q.correctAnswer ? "success" : "default"}
                        sx={isAdmin && opt === q.correctAnswer ? { fontWeight: 700 } : {}}
                      />
                    ))}
                  </Stack>
                )}
              </Box>

              {isAdmin && (
                <Button
                  color="error"
                  variant="outlined"
                  size="small"
                  onClick={() => deleteQuestion(q._id)}
                  sx={{ borderRadius: 2, flexShrink: 0 }}
                >
                  Delete
                </Button>
              )}
            </Stack>
          </Paper>
        ))}
      </Stack>
    </Stack>
  );
}