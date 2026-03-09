import { memo } from "react";
import { Paper, Stack, Typography, Chip, Box, Button, Divider } from "@mui/material";
import { Link } from "react-router-dom";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import StarIcon from "@mui/icons-material/Star";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import { Exam } from "../types/exam.types";

export interface ExamCardProps {
  exam: Exam;
  isAdmin: boolean;
  hasAttempted: boolean;
  onDeleteClick: (id: string) => void;
}

const styles = {
  paper: {
    p: { xs: 2.5, md: 3 },
    borderRadius: 4,
    border: "1px solid rgba(0,0,0,0.03)",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    "&:hover": { 
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 10px 10px -5px rgba(0, 0, 0, 0.04)", 
      transform: "translateY(-4px)",
      borderColor: "primary.light"
    },
  },
  titleText: { letterSpacing: "-0.5px" },
  chipBold: { fontWeight: 700, borderRadius: 1.5 },
  btnRadius: { borderRadius: 2, fontWeight: 600 },
};

const ExamCard = memo(({ exam, isAdmin, hasAttempted, onDeleteClick }: ExamCardProps) => {
  return (
    <Paper sx={styles.paper}>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
        <Box flex={1} mr={2}>
          <Typography variant="h5" fontWeight={800} mb={1} sx={styles.titleText}>
            {exam.title}
          </Typography>
          {exam.description && (
            <Typography variant="body1" color="text.secondary" mb={2} sx={{ lineHeight: 1.6 }}>
              {exam.description}
            </Typography>
          )}
          <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
            <Chip
              icon={<AccessTimeIcon fontSize="small" />}
              label={`${exam.duration} min`}
              size="small"
              variant="outlined"
              color="primary"
              sx={styles.chipBold}
            />
            <Chip
              icon={<StarIcon fontSize="small" />}
              label={`${exam.totalMarks} marks`}
              size="small"
              variant="outlined"
              color="secondary"
              sx={styles.chipBold}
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
                sx={styles.chipBold}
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
                sx={styles.btnRadius}
              >
                Questions
              </Button>
              <Button
                component={Link}
                to={`/admin/exams/${exam._id}/attempts`}
                variant="outlined"
                color="secondary"
                size="small"
                sx={styles.btnRadius}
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
            sx={styles.btnRadius}
          >
            Leaderboard
          </Button>

          {!isAdmin && hasAttempted && (
            <Chip
              icon={<CheckCircleIcon />}
              label="Attempted"
              color="success"
              size="small"
              variant="outlined"
              sx={styles.chipBold}
            />
          )}

          <Button
            component={Link}
            to={`/exam/${exam._id}`}
            variant={!isAdmin && hasAttempted ? "outlined" : "contained"}
            color={!isAdmin && hasAttempted ? "success" : "primary"}
            size="small"
            sx={styles.btnRadius}
          >
            {isAdmin ? "Preview" : hasAttempted ? "View Exam" : "Start Exam"}
          </Button>

          {isAdmin && (
            <>
              <Divider orientation="vertical" flexItem />
              <Button
                component={Link}
                to={`/admin/exams/edit/${exam._id}`}
                variant="outlined"
                size="small"
                sx={styles.btnRadius}
              >
                Edit
              </Button>
              <Button
                color="error"
                variant="outlined"
                size="small"
                onClick={() => onDeleteClick(exam._id)}
                sx={styles.btnRadius}
              >
                Delete
              </Button>
            </>
          )}
        </Stack>
      </Stack>
    </Paper>
  );
});

ExamCard.displayName = "ExamCard";
export default ExamCard;
