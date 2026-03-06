import { createContext, useContext } from "react";

export interface NotificationContextValue {
  notifyResult: (examTitle: string, score: number, totalMarks: number) => void;
}

export const NotificationContext = createContext<NotificationContextValue>({
  notifyResult: () => {},
});

export function useNotifications(): NotificationContextValue {
  return useContext(NotificationContext);
}
