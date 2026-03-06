import {
  Stack,
  Typography,
  Button,
  Paper,
  Chip,
  CircularProgress,
  Box,
  Divider,
} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import StarIcon from "@mui/icons-material/Star";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import {
  useGetExamsQuery,
  useDeleteExamMutation,
} from "../api/examApi";

import CreateExamForm from "../components/CreateExamForm";
import { Link } from "react-router-dom";
import { useAppSelector } from "../../../app/hooks";
import { useGetMyAttemptsQuery } from "../../attempt/api/attemptApi";

export default function ExamListPage() {
  const { data, isLoading, isError } = useGetExamsQuery();
  const exams = data?.exams ?? [];
  const user = useAppSelector((state) => state.auth.user);
  const isAdmin = user?.role === "ADMIN";

  const { data: myAttemptsData } = useGetMyAttemptsQuery();
  const attemptedExamIds = new Set(
    (myAttemptsData?.attempts ?? []).map((a) =>
      typeof a.examId === "string" ? a.examId : (a.examId as { _id: string })?._id
    )
  );

  const [deleteExam] = useDeleteExamMutation();

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this exam?")) return;
    await deleteExam(id);
  };

  return (
    <Stack spacing={4} mt={2}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Exams
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {isAdmin ? "Create and manage your exams" : "Browse available exams"}
          </Typography>
        </Box>
        <Chip
          label={isAdmin ? "Admin" : "Student"}
          color={isAdmin ? "primary" : "default"}
          variant="outlined"
          size="small"
        />
      </Stack>

      {isAdmin && (
        <Paper
          sx={{
            p: 3,
            borderRadius: 3,
            border: "1px solid",
            borderColor: "primary.light",
            background: "rgba(102,126,234,0.04)",
          }}
        >
          <Typography variant="h6" fontWeight={600} mb={2}>
            Create New Exam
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
        <Paper sx={{ p: 4, textAlign: "center", borderRadius: 3 }}>
          <Typography color="text.secondary">No exams available yet.</Typography>
        </Paper>
      )}

      <Stack spacing={2}>
        {exams.map((exam) => (
          <Paper
            key={exam._id}
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: 2,
              transition: "all 0.2s ease",
              "&:hover": { boxShadow: 5, transform: "translateY(-2px)" },
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
              <Box flex={1} mr={2}>
                <Typography variant="h6" fontWeight={700} mb={0.5}>
                  {exam.title}
                </Typography>
                {exam.description && (
                  <Typography variant="body2" color="text.secondary" mb={1.5}>
                    {exam.description}
                  </Typography>
                )}
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  <Chip
                    icon={<AccessTimeIcon fontSize="small" />}
                    label={`${exam.duration} min`}
                    size="small"
                    variant="outlined"
                    color="primary"
                  />
                  <Chip
                    icon={<StarIcon fontSize="small" />}
                    label={`${exam.totalMarks} marks`}
                    size="small"
                    variant="outlined"
                    color="secondary"
                  />
                  {isAdmin && (
                    <Chip
                      label={
                        exam.isReady
                          ? `Ready (${exam.questionCount} Qs)`
                          : exam.questionCount === 0
                          ? "No Questions!"
                          : `Marks: ${exam.marksUsed ?? 0}/${exam.totalMarks}`
                      }
                      size="small"
                      variant="outlined"
                      color={exam.isReady ? "success" : "error"}
                    />
                  )}
                </Stack>
              </Box>

              <Stack direction="row" spacing={1} flexShrink={0} flexWrap="wrap" justifyContent="flex-end">
                {isAdmin && (
                  <>
                    <Button
                      component={Link}
                      to={`/questions/${exam._id}`}
                      variant="outlined"
                      size="small"
                      sx={{ borderRadius: 2 }}
                    >
                      Questions
                    </Button>
                    <Button
                      component={Link}
                      to={`/admin/exams/${exam._id}/attempts`}
                      variant="outlined"
                      color="secondary"
                      size="small"
                      sx={{ borderRadius: 2 }}
                    >
                      Attempts
                    </Button>
                  </>
                )}

                <Button
                  component={Link}
                  to={`/leaderboard/${exam._id}`}
                  variant="outlined"
                  color="warning"
                  size="small"
                  startIcon={<EmojiEventsIcon />}
                  sx={{ borderRadius: 2 }}
                >
                  Leaderboard
                </Button>

                {!isAdmin && attemptedExamIds.has(exam._id) && (
                  <Chip
                    icon={<CheckCircleIcon />}
                    label="Attempted"
                    color="success"
                    size="small"
                    variant="outlined"
                    sx={{ fontWeight: 700 }}
                  />
                )}

                <Button
                  component={Link}
                  to={`/exam/${exam._id}`}
                  variant={!isAdmin && attemptedExamIds.has(exam._id) ? "outlined" : "contained"}
                  color={!isAdmin && attemptedExamIds.has(exam._id) ? "success" : "primary"}
                  size="small"
                  disabled={false}
                  sx={{ borderRadius: 2 }}
                >
                  {isAdmin ? "Preview" : attemptedExamIds.has(exam._id) ? "View Exam" : "Start Exam"}
                </Button>

                {isAdmin && (
                  <>
                    <Divider orientation="vertical" flexItem />
                    <Button
                      component={Link}
                      to={`/admin/exams/edit/${exam._id}`}
                      variant="outlined"
                      size="small"
                      sx={{ borderRadius: 2 }}
                    >
                      Edit
                    </Button>
                    <Button
                      color="error"
                      variant="outlined"
                      size="small"
                      onClick={() => handleDelete(exam._id)}
                      sx={{ borderRadius: 2 }}
                    >
                      Delete
                    </Button>
                  </>
                )}
              </Stack>
            </Stack>
          </Paper>
        ))}
      </Stack>
    </Stack>
  );
}