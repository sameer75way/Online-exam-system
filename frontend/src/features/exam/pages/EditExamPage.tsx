import { Stack, TextField, Button, Typography, Box, Paper } from "@mui/material";
import { useGetExamByIdQuery, useUpdateExamMutation } from "../api/examApi";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const editSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").optional(),
  description: z.string().optional(),
  duration: z.number().min(1, "Duration must be at least 1 minute").optional(),
  totalMarks: z.number().min(1, "Total marks must be at least 1").optional(),
});

type EditInput = z.infer<typeof editSchema>;

const styles = {
  container: {
    minHeight: "calc(100vh - 100px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    py: 4,
  },
  paper: {
    p: { xs: 3, md: 5 },
    borderRadius: 4,
    width: "100%",
    maxWidth: 540,
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05)",
    border: "1px solid rgba(255,255,255,0.5)",
    backdropFilter: "blur(20px)",
    background: "rgba(255, 255, 255, 0.9)",
  },
  title: { fontWeight: 800, mb: 1, letterSpacing: "-0.5px" },
  subtitle: { color: "text.secondary", mb: 4 },
  submitBtn: { py: 1.5, mt: 2, fontSize: "1rem", fontWeight: 700 },
};

import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

export default function EditExamPage() {
  const { examId } = useParams();
  const navigate = useNavigate();

  const { data } = useGetExamByIdQuery(examId!);
  const [updateExam] = useUpdateExamMutation();

  const exam = data?.exam;

  const { register, handleSubmit, formState: { errors } } = useForm<EditInput>({
    resolver: zodResolver(editSchema),
    values: exam,
    
  });

  const onSubmit = async (values: EditInput) => {
    if (!examId) return;
    await updateExam({ examId, ...values }).unwrap();

    navigate("/exams");
  };

  if (!exam) return null;

  return (
    <Box sx={styles.container}>
      <Paper elevation={0} sx={styles.paper}>
        <Typography variant="h4" sx={styles.title}>
          Edit Exam Setup
        </Typography>
        <Typography variant="body1" sx={styles.subtitle}>
          Modify the metadata and configurations for this assessment.
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={2.5}>
            <TextField 
              label="Exam Title" 
              variant="outlined"
              fullWidth
              {...register("title")} 
              error={!!errors.title}
              helperText={errors.title?.message}
            />

            <TextField 
              label="Description" 
              variant="outlined"
              fullWidth
              {...register("description")} 
              multiline
              minRows={3}
            />

            <Stack direction="row" spacing={2.5}>
              <TextField
                label="Duration (mins)"
                type="number"
                variant="outlined"
                fullWidth
                {...register("duration", { valueAsNumber: true })}
                error={!!errors.duration}
                helperText={errors.duration?.message}
              />

              <TextField
                label="Total Marks"
                type="number"
                variant="outlined"
                fullWidth
                {...register("totalMarks", { valueAsNumber: true })}
                error={!!errors.totalMarks}
                helperText={errors.totalMarks?.message}
              />
            </Stack>

            <Button 
              type="submit" 
              variant="contained" 
              size="large"
              disableElevation
              sx={styles.submitBtn}
            >
              Save Configuration
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}