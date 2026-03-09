import { Stack, Paper, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

interface ExamScoreViewProps {
  score: number;
  totalMarks: number | string;
}

const styles = {
  scoreStack: { spacing: 3, alignItems: "center", mt: 8 },
  scorePaper: {
    p: 5,
    textAlign: "center",
    borderRadius: 3,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "#fff",
    minWidth: 320,
    mb: 2,
  },
  scoreMarksText: { opacity: 0.85 },
};

export default function ExamScoreView({ score, totalMarks }: ExamScoreViewProps) {
  const navigate = useNavigate();

  return (
    <Stack sx={styles.scoreStack}>
      <Paper sx={styles.scorePaper}>
        <Typography variant="h4" fontWeight={700} mb={1}>
          Exam Submitted!
        </Typography>
        <Typography variant="h2" fontWeight={800}>
          {score}
        </Typography>
        <Typography variant="body1" sx={styles.scoreMarksText}>
          out of {totalMarks} marks
        </Typography>
      </Paper>
      <Stack direction="row" spacing={2}>
        <Button variant="outlined" onClick={() => navigate("/results")}>
          View My Results
        </Button>
        <Button variant="contained" onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </Button>
      </Stack>
    </Stack>
  );
}
