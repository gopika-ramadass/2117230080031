import { Log } from "./logging_middleware/index";

const NOTIFICATIONS_API_URL = "http://20.207.122.201/evaluation-service/notifications";
const AUTH_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJnb3Bpa2Euci4yMDIzLmNzYnNAcml0Y2hlbm5haS5lZHUuaW4iLCJleHAiOjE3NzgwNDUzNTMsImlhdCI6MTc3ODA0NDQ1MywiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImJmNzFhZGU4LTUyM2YtNGM1NC1hNGM0LWJkZDU2NTdjNjcwYSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImdvcGlrYSByYW1hZGFzcyIsInN1YiI6IjM4MmJmZGQ5LTk4ZDItNDg2My1hNmJjLTAwZTA1OTE0ZTNhMCJ9LCJlbWFpbCI6ImdvcGlrYS5yLjIwMjMuY3Nic0ByaXRjaGVubmFpLmVkdS5pbiIsIm5hbWUiOiJnb3Bpa2EgcmFtYWRhc3MiLCJyb2xsTm8iOiIyMTE3MjMwMDgwMDMxIiwiYWNjZXNzQ29kZSI6IkJUQ0RxVCIsImNsaWVudElEIjoiMzgyYmZkZDktOThkMi00ODYzLWE2YmMtMDBlMDU5MTRlM2EwIiwiY2xpZW50U2VjcmV0IjoiVkJ5QUJ2UkFyakhYQnlBUCJ9.NTm8iGEJTzf-jur3iaq_a-tgjuuwpZRycZSPidpjLmc";

interface Notification {
  ID: string;
  Type: "Placement" | "Result" | "Event";
  Message: string;
  Timestamp: string;
}

const TYPE_WEIGHTS: Record<string, number> = {
  "Placement": 3,
  "Result": 2,
  "Event": 1
};

async function fetchNotifications(): Promise<Notification[]> {
  try {
    await Log("backend", "info", "api", "Fetching notifications from API");
    const response = await fetch(NOTIFICATIONS_API_URL, {
      headers: {
        "Authorization": `Bearer ${AUTH_TOKEN}`
      }
    });
    
    if (!response.ok) {
      throw new Error(`API returned ${response.status}`);
    }

    const data = await response.json() as any;
    await Log("backend", "info", "api", `Successfully fetched ${data.notifications.length} notifications`);
    return data.notifications;
  } catch (error: any) {
    await Log("backend", "error", "api", `Failed to fetch notifications: ${error.message}`);
    return [];
  }
}

function getPriorityNotifications(notifications: Notification[], n: number = 10): Notification[] {
  // Priority: Weight (Type) DESC, then Timestamp DESC
  return notifications.sort((a, b) => {
    const weightA = TYPE_WEIGHTS[a.Type] || 0;
    const weightB = TYPE_WEIGHTS[b.Type] || 0;

    if (weightA !== weightB) {
      return weightB - weightA;
    }

    return new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime();
  }).slice(0, n);
}

async function main() {
  await Log("backend", "info", "service", "Starting Priority Inbox processing");
  
  const notifications = await fetchNotifications();
  if (notifications.length === 0) {
    console.log("No notifications found.");
    return;
  }

  const top10 = getPriorityNotifications(notifications, 10);

  console.log("\n--- Top 10 Priority Notifications ---");
  console.table(top10.map(n => ({
    ID: n.ID.substring(0, 8) + "...",
    Type: n.Type,
    Message: n.Message,
    Timestamp: n.Timestamp
  })));

  await Log("backend", "info", "service", "Successfully processed top 10 notifications");
}

main();
