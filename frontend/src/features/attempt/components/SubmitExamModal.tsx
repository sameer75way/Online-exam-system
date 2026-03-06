import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Stack,
  Chip,
} from "@mui/material";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;

  total: number;
  answered: number;
}

export default function SubmitExamModal({
  open,
  onClose,
  onSubmit,
  total,
  answered,
}: Props) {
  const unanswered = total - answered;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Submit Exam?</DialogTitle>

      <DialogContent>
        <Stack spacing={2} mt={1}>
          <Typography variant="body2">
            Please review your exam before submitting.
          </Typography>

          <Stack direction="row" spacing={1}>
            <Chip
              label={`Total: ${total}`}
              color="primary"
              variant="outlined"
            />

            <Chip
              label={`Answered: ${answered}`}
              color="success"
              variant="outlined"
            />

            <Chip
              label={`Unanswered: ${unanswered}`}
              color="warning"
              variant="outlined"
            />
          </Stack>

          {unanswered > 0 && (
            <Typography color="warning.main" variant="body2">
              You still have unanswered questions.
            </Typography>
          )}
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} variant="outlined">
          Cancel
        </Button>

        <Button
          onClick={onSubmit}
          variant="contained"
          color="error"
        >
          Submit Exam
        </Button>
      </DialogActions>
    </Dialog>
  );
}