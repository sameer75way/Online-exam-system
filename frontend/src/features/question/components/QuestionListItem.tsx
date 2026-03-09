import { memo } from "react";
import { Paper, Stack, Box, Chip, Typography, Button } from "@mui/material";

export interface QuestionListItemProps {
  question: {
    _id: string;
    type: string;
    marks: number;
    question: string;
    options?: string[];
    correctAnswer?: string;
  };
  index: number;
  isAdmin: boolean;
  onDelete: (id: string) => void;
}

const styles = {
  paper: {
    p: 3,
    borderRadius: 3,
    boxShadow: 1,
    borderLeft: "4px solid",
    borderColor: "secondary.main",
    transition: "all 0.2s ease",
    "&:hover": { boxShadow: 4 },
  },
  chipQ: { fontWeight: 700, minWidth: 40 },
};

const QuestionListItem = memo(({ question: q, index, isAdmin, onDelete }: QuestionListItemProps) => {
  return (
    <Paper sx={styles.paper}>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
        <Box flex={1} mr={2}>
          <Stack direction="row" alignItems="center" spacing={1} mb={1}>
            <Chip
              label={`Q${index + 1}`}
              size="small"
              color="secondary"
              sx={styles.chipQ}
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
              {q.options.map((opt: string) => (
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
            onClick={() => onDelete(q._id)}
            sx={{ borderRadius: 2, flexShrink: 0 }}
          >
            Delete
          </Button>
        )}
      </Stack>
    </Paper>
  );
});

QuestionListItem.displayName = "QuestionListItem";
export default QuestionListItem;
