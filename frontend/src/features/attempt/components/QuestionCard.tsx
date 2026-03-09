import { memo } from "react";
import { Paper, Stack, Typography, Chip, Box, Divider, Button } from "@mui/material";

export interface QuestionCardProps {
  question: {
    _id: string;
    type: string;
    marks: number;
    question: string;
    options?: string[];
  };
  currentIndex: number;
  selectedAnswer?: string;
  isReviewMarked: boolean;
  isFirst: boolean;
  isLast: boolean;
  onAnswer: (qId: string, answer: string) => void;
  onToggleReview: (qId: string) => void;
  onPrev: () => void;
  onNext: () => void;
}

const styles = {
  paper: { p: 3, borderRadius: 3, boxShadow: 2 },
  optionPaper: {
    p: 2,
    display: "flex",
    alignItems: "center",
    gap: 2,
    cursor: "pointer",
    borderRadius: 2,
    border: "2px solid",
    transition: "all 0.2s ease",
    "&:hover": {
      borderColor: "primary.light",
      transform: "translateX(4px)",
    },
  },
  optionBox: {
    width: 28,
    height: 28,
    borderRadius: "50%",
    border: "2px solid",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  optionPaperActive: (isSelected: boolean) => ({
    borderColor: isSelected ? "primary.main" : "transparent",
    background: isSelected
      ? "linear-gradient(90deg, rgba(102,126,234,0.12) 0%, rgba(118,75,162,0.08) 100%)"
      : "background.paper",
  }),
  optionBoxActive: (isSelected: boolean) => ({
    borderColor: isSelected ? "primary.main" : "grey.400",
  }),
  optionDot: { width: 12, height: 12, borderRadius: "50%", bgcolor: "primary.main" },
  divider: { my: 2 }
};

const QuestionCard = memo(({
  question,
  currentIndex,
  selectedAnswer,
  isReviewMarked,
  isFirst,
  isLast,
  onAnswer,
  onToggleReview,
  onPrev,
  onNext,
}: QuestionCardProps) => {
  const isTrueFalse = question.type === "TRUE_FALSE";
  const options = isTrueFalse ? ["True", "False"] : (question.options ?? []);

  return (
    <Paper sx={styles.paper}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="body2" color="text.secondary">
          Question {currentIndex + 1} · {isTrueFalse ? "True / False" : "MCQ"} · {question.marks} mark
          {question.marks !== 1 ? "s" : ""}
        </Typography>
        {isReviewMarked && <Chip label="Marked for Review" color="warning" size="small" />}
      </Stack>

      <Typography variant="h6" fontWeight={600} mb={3}>
        {question.question}
      </Typography>

      <Stack spacing={1.5}>
        {options.map((opt) => {
          const isSelected = selectedAnswer === opt;
          return (
            <Paper
              key={opt}
              onClick={() => onAnswer(question._id, opt)}
              elevation={isSelected ? 4 : 1}
              sx={{ ...styles.optionPaper, ...styles.optionPaperActive(isSelected) }}
            >
              <Box
                sx={{ ...styles.optionBox, ...styles.optionBoxActive(isSelected) }}
              >
                {isSelected && (
                  <Box
                    sx={styles.optionDot}
                  />
                )}
              </Box>
              <Typography fontWeight={isSelected ? 600 : 400}>{opt}</Typography>
            </Paper>
          );
        })}
      </Stack>

      <Divider sx={styles.divider} />

      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" disabled={isFirst} onClick={onPrev} size="small">
            ← Previous
          </Button>
          <Button variant="outlined" disabled={isLast} onClick={onNext} size="small">
            Next →
          </Button>
        </Stack>
        <Button
          variant={isReviewMarked ? "contained" : "outlined"}
          color="warning"
          size="small"
          onClick={() => onToggleReview(question._id)}
        >
          {isReviewMarked ? "Unmark Review" : "Mark for Review"}
        </Button>
      </Stack>
    </Paper>
  );
});

QuestionCard.displayName = "QuestionCard";
export default QuestionCard;
