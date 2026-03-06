import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Stack, TextField, Button, Typography } from "@mui/material";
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

    navigate("/admin/exams");
  };

  if (!exam) return null;

  return (
    <Stack spacing={2} maxWidth={400}>
      <Typography variant="h5">Edit Exam</Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={2}>
          <TextField 
            label="Title" 
            {...register("title")} 
            error={!!errors.title}
            helperText={errors.title?.message}
          />

          <TextField 
            label="Description" 
            {...register("description")} 
            multiline
            minRows={2}
          />

          <TextField
            label="Duration"
            type="number"
            {...register("duration", { valueAsNumber: true })}
            error={!!errors.duration}
            helperText={errors.duration?.message}
          />

          <TextField
            label="Total Marks"
            type="number"
            {...register("totalMarks", { valueAsNumber: true })}
            error={!!errors.totalMarks}
            helperText={errors.totalMarks?.message}
          />

          <Button type="submit" variant="contained">
            Save
          </Button>
        </Stack>
      </form>
    </Stack>
  );
}