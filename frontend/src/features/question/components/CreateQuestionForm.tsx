import { Stack, Button, TextField, MenuItem } from "@mui/material";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { useCreateQuestionMutation } from "../api/questionApi";

const formSchema = z.object({
  examId: z.string(),
  question: z.string().min(5, "Question must be at least 5 characters"),
  type: z.enum(["MCQ", "TRUE_FALSE"]),
  optionsRaw: z.string().optional(),
  correctAnswer: z.string().min(1, "Correct answer is required"),
  marks: z.number().min(1, "Marks must be at least 1"),
});

type FormInput = z.infer<typeof formSchema>;

export default function CreateQuestionForm({ examId }: { examId: string }) {
  const [createQuestion, { isLoading }] = useCreateQuestionMutation();

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors },
  } = useForm<FormInput>({
    resolver: zodResolver(formSchema),
    defaultValues: { examId, type: "MCQ", marks: 1 },
  });

  
  const questionType = useWatch({ control, name: "type" });
  const isTrueFalse = questionType === "TRUE_FALSE";

  
  const handleTypeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newType = e.target.value as "MCQ" | "TRUE_FALSE";
    setValue("type", newType);
    if (newType === "TRUE_FALSE") {
      setValue("optionsRaw", "");
      setValue("correctAnswer", "True");
    } else {
      setValue("correctAnswer", "");
    }
  };

  const onSubmit = async (data: FormInput) => {
    const options = isTrueFalse
      ? ["True", "False"]
      : data.optionsRaw
        ? data.optionsRaw.split(",").map((s) => s.trim()).filter(Boolean)
        : [];

    if (!isTrueFalse) {
      if (options.length < 2) {
        toast.error("MCQ must have at least 2 options (comma-separated)");
        return;
      }
      if (!options.includes(data.correctAnswer.trim())) {
        toast.error("Correct answer must exactly match one of the options");
        return;
      }
    }

    try {
      await createQuestion({
        examId: data.examId,
        question: data.question,
        type: data.type,
        options: isTrueFalse ? undefined : options,
        correctAnswer: data.correctAnswer,
        marks: data.marks,
      }).unwrap();

      reset({ examId, type: "MCQ", marks: 1 });
      toast.success("Question added successfully!");
    } catch (err) {
      const msg =
        err && typeof err === "object" && "data" in err
          ? (err as { data?: { message?: string } }).data?.message
          : undefined;
      toast.error(msg ?? "Failed to add question");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={2} maxWidth={500}>
        <TextField
          label="Question"
          {...register("question")}
          error={!!errors.question}
          helperText={errors.question?.message}
          multiline
          minRows={2}
        />

        <TextField
          select
          label="Type"
          defaultValue="MCQ"
          {...register("type")}
          onChange={handleTypeChange}
        >
          <MenuItem value="MCQ">Multiple Choice (MCQ)</MenuItem>
          <MenuItem value="TRUE_FALSE">True / False</MenuItem>
        </TextField>

        <TextField
          label="Options (comma-separated)"
          {...register("optionsRaw")}
          placeholder="e.g. Paris, London, Berlin, Rome"
          helperText={
            isTrueFalse
              ? "Not needed for True/False questions"
              : "Separate each option with a comma"
          }
          disabled={isTrueFalse}
        />

        {isTrueFalse ? (
          <TextField
            select
            label="Correct Answer"
            defaultValue="True"
            {...register("correctAnswer")}
            error={!!errors.correctAnswer}
            helperText={errors.correctAnswer?.message}
          >
            <MenuItem value="True">True</MenuItem>
            <MenuItem value="False">False</MenuItem>
          </TextField>
        ) : (
          <TextField
            label="Correct Answer"
            {...register("correctAnswer")}
            error={!!errors.correctAnswer}
            helperText={errors.correctAnswer?.message ?? "Must exactly match one of the options above"}
          />
        )}

        <TextField
          label="Marks"
          type="number"
          {...register("marks", { valueAsNumber: true })}
          error={!!errors.marks}
          helperText={errors.marks?.message}
          inputProps={{ min: 1 }}
        />

        <Button
          type="submit"
          variant="contained"
          disabled={isLoading}
          sx={{ alignSelf: "flex-start", px: 4, py: 1.2, borderRadius: 2, fontWeight: 600 }}
        >
          {isLoading ? "Adding..." : "Add Question"}
        </Button>
      </Stack>
    </form>
  );
}