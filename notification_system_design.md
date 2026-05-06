# Notification System Design - Stage 1

## Priority Inbox Approach

The Priority Inbox is designed to help students focus on the most critical updates by ranking notifications based on their **Type** and **Recency**.

### 1. Priority Calculation
Each notification is assigned a weight based on its category:
- **Placement**: Weight 3 (Highest Priority)
- **Result**: Weight 2
- **Event**: Weight 1 (Lowest Priority)

The sorting algorithm follows a multi-tier comparison:
1. **Primary Sort**: Weight (Descending). `Placement` notifications always appear above `Results`, which appear above `Events`.
2. **Secondary Sort**: Timestamp (Descending). Within the same category, the most recent notifications are prioritized.

### 2. Efficient Maintenance of Top 'n'

As new notifications stream into the system, maintaining the Top 10 efficiently is crucial. 

#### Strategy: Min-Heap (Priority Queue)
Instead of re-sorting the entire dataset (O(N log N)) every time a new notification arrives, we can use a **Min-Heap** of fixed size `k` (where `k = 10`).

- **Initialization**: Insert the first 10 notifications into the heap (O(k log k)).
- **Processing New Notifications**:
  - For each incoming notification, compare its priority with the root of the heap (the minimum priority element in the current Top 10).
  - If the new notification has a **higher** priority than the root, remove the root and insert the new notification.
  - Re-heapify the structure.
- **Complexity**:
  - Time: **O(N log k)**, where N is the total number of notifications and k is the limit (10).
  - Space: **O(k)**.

This approach ensures that the system remains responsive even with a high volume of incoming notifications, as we only perform logarithmic operations relative to the small size of the priority inbox (10-20 items).

## Implementation Details

- **Language**: TypeScript (Node.js)
- **Logging**: Integrated with a custom reusable `Log` middleware that records every API interaction and processing milestone to the test server.
- **API**: Consumes the protected `evaluation-service/notifications` endpoint using Bearer authentication.
