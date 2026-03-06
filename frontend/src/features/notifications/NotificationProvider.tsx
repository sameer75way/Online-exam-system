import { useEffect, useRef, ReactNode } from "react";
import { useGetExamsQuery } from "../exam/api/examApi";
import { Exam } from "../exam/types/exam.types";
import { NotificationContext } from "./NotificationContext";

function scheduleNotification(title: string, body: string, fireAt: Date): ReturnType<typeof setTimeout> | undefined {
  const delay = fireAt.getTime() - Date.now();
  if (delay <= 0 || delay > 2147483647) return undefined;
  return setTimeout(() => {
    if (Notification.permission === "granted") {
      new Notification(title, { body, icon: "/favicon.ico" });
    }
  }, delay);
}

interface Props {
  children: ReactNode;
}

export default function NotificationProvider({ children }: Props) {
  const { data: examsData } = useGetExamsQuery();
  const timerRefs = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    timerRefs.current.forEach(clearTimeout);
    timerRefs.current = [];

    if (!examsData?.exams) return;

    const now = Date.now();

    examsData.exams.forEach((exam: Exam) => {
      const startTime = new Date(exam.startTime).getTime();
      const reminderTime = startTime - 30 * 60 * 1000;

      if (reminderTime > now) {
        const t = scheduleNotification(
          "📝 Exam Starting Soon",
          `"${exam.title}" starts in 30 minutes. Get ready!`,
          new Date(reminderTime)
        );
        if (t !== undefined) timerRefs.current.push(t);
      }

      if (startTime > now) {
        const t = scheduleNotification(
          "🚀 Exam Started",
          `"${exam.title}" has just started. Go take it now!`,
          new Date(startTime)
        );
        if (t !== undefined) timerRefs.current.push(t);
      }
    });

    return () => {
      timerRefs.current.forEach(clearTimeout);
    };
  }, [examsData]);

  const notifyResult = (examTitle: string, score: number, totalMarks: number): void => {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("✅ Result Available", {
        body: `You scored ${score}/${totalMarks} on "${examTitle}". Check your results!`,
        icon: "/favicon.ico",
      });
    }
  };

  return (
    <NotificationContext.Provider value={{ notifyResult }}>
      {children}
    </NotificationContext.Provider>
  );
}
