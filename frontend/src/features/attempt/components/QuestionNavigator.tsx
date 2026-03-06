import { Button, Stack, Tooltip } from "@mui/material";

interface Props {
  total: number;
  current: number;
  setCurrent: (i: number) => void;

  answeredSet?: Record<string, string>;
  reviewSet?: Record<string, boolean>;

  questionIds?: string[];
}

export default function QuestionNavigator({
  total,
  current,
  setCurrent,
  answeredSet = {},
  reviewSet = {},
  questionIds = [],
}: Props) {
  return (
    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
      {Array.from({ length: total }).map((_, i) => {
        const qId = questionIds[i];

        const isAnswered = qId ? !!answeredSet[qId] : false;
        const isReview = qId ? !!reviewSet[qId] : false;
        const isCurrent = i === current;

        let color: "primary" | "success" | "warning" | "inherit" = "inherit";
        let variant: "contained" | "outlined" = "outlined";

        if (isCurrent) {
          color = "primary";
          variant = "contained";
        } else if (isReview) {
          color = "warning";
          variant = "contained";
        } else if (isAnswered) {
          color = "success";
          variant = "contained";
        }

        let tooltip = "Not answered";

        if (isCurrent) tooltip = "Current question";
        else if (isReview) tooltip = "Marked for review";
        else if (isAnswered) tooltip = "Answered";

        return (
          <Tooltip key={i} title={tooltip} arrow>
            <Button
              variant={variant}
              color={color}
              onClick={() => setCurrent(i)}
              sx={{
                minWidth: 40,
                width: 40,
                height: 40,
                borderRadius: 1.5,
                p: 0,
                fontWeight: 700,
              }}
            >
              {i + 1}
            </Button>
          </Tooltip>
        );
      })}
    </Stack>
  );
}