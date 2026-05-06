export interface Notification {
  ID: string;
  Type: "Placement" | "Result" | "Event";
  Message: string;
  Timestamp: string;
  read?: boolean; // Frontend only state
}

export interface NotificationResponse {
  notifications: Notification[];
}

export type NotificationType = "Event" | "Result" | "Placement" | "All";
