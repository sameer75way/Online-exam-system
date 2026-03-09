import { Stack, Button, TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { useCreateExamMutation } from "../api/examApi";
import { useNavigate } from "react-router-dom";

const styles = {
  submitBtn: { alignSelf: "flex-start", px: 4, py: 1.5, borderRadius: 2, fontWeight: 700, fontSize: "1rem" }
};

const formSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().optional(),
  duration: z.number().min(1, "Duration must be at least 1 minute"),
  totalMarks: z.number().min(1, "Total marks must be at least 1").max(1000, "Total marks cannot exceed 1000"),
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
}).refine(
  (data) => new Date(data.endTime) > new Date(data.startTime),
  { message: "End time must be after start time", path: ["endTime"] }
);

type FormInput = z.infer<typeof formSchema>;

export default function CreateExamForm() {
  const [createExam, { isLoading }] = useCreateExamMutation();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormInput>({
    resolver: zodResolver(formSchema),
    defaultValues: { duration: 30, totalMarks: 100 },
  });

  const onSubmit = async (data: FormInput) => {
    const payload = {
      ...data,
      startTime: new Date(data.startTime).toISOString(),
      endTime: new Date(data.endTime).toISOString(),
    };

    try {
      const res = await createExam(payload).unwrap();
      reset({ duration: 30, totalMarks: 100 });
      toast.success("Exam created successfully!");
      navigate(`/questions/${res.exam._id}`);
    } catch (err) {
      const msg =
        err && typeof err === "object" && "data" in err
          ? (err as { data?: { message?: string } }).data?.message
          : undefined;
      toast.error(msg ?? "Failed to create exam");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={2.5} maxWidth={600}>
        <TextField
          label="Title"
          {...register("title")}
          error={!!errors.title}
          helperText={errors.title?.message}
        />

        <TextField
          label="Description (optional)"
          {...register("description")}
          multiline
          minRows={2}
        />

        <Stack direction="row" spacing={2}>
          <TextField
            label="Duration (minutes)"
            type="number"
            fullWidth
            {...register("duration", { valueAsNumber: true })}
            error={!!errors.duration}
            helperText={errors.duration?.message}
            inputProps={{ min: 1 }}
          />
          <TextField
            label="Total Marks"
            type="number"
            fullWidth
            {...register("totalMarks", { valueAsNumber: true })}
            error={!!errors.totalMarks}
            helperText={errors.totalMarks?.message}
            inputProps={{ min: 1 }}
          />
        </Stack>

        <Stack direction="row" spacing={2}>
          <TextField
            label="Start Time"
            type="datetime-local"
            fullWidth
            {...register("startTime")}
            error={!!errors.startTime}
            helperText={errors.startTime?.message}
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            label="End Time"
            type="datetime-local"
            fullWidth
            {...register("endTime")}
            error={!!errors.endTime}
            helperText={errors.endTime?.message}
            InputLabelProps={{ shrink: true }}
          />
        </Stack>

        <Button
          type="submit"
          variant="contained"
          disabled={isLoading}
          sx={styles.submitBtn}
        >
          {isLoading ? "Creating..." : "Create Exam"}
        </Button>
      </Stack>
    </form>
  );
}