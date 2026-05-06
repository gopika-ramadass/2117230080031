import { Notification, NotificationResponse } from "./types";
import { logToService } from "./logger";

const API_BASE = "/api/notifications";

export async function fetchNotifications(params?: {
  limit?: number;
  page?: number;
  notification_type?: string;
}): Promise<NotificationResponse> {
  const url = new URL(API_BASE, typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000');
  if (params?.limit) url.searchParams.append("limit", params.limit.toString());
  if (params?.page) url.searchParams.append("page", params.page.toString());
  if (params?.notification_type && params.notification_type !== "All") {
    url.searchParams.append("notification_type", params.notification_type);
  }

  try {
    await logToService("frontend", "info", "api", `Fetching notifications: ${url.searchParams.toString()}`);
    
    const response = await fetch(url.toString());

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error: any) {
    await logToService("frontend", "error", "api", `Fetch failed: ${error.message}`);
    throw error;
  }
}
