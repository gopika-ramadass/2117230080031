Notification System Design - Stage 1
Priority Inbox Approach
The Priority Inbox helps students focus on the most important updates by ranking notifications based on their type and how recent they are.

Priority Calculation
Each notification gets a weight based on its category:

Placement: Weight 3 (highest priority)

Result: Weight 2

Event: Weight 1 (lowest priority)

The sorting works in two steps:

First, sort by weight (highest first). So Placement always shows above Results, which show above Events.

Then, within the same category, sort by timestamp (newest first).

Keeping Top 10 Efficient
When new notifications keep coming in, we need to keep just the top 10 without slowing down.

Using Min-Heap (Priority Queue)
Don't resorted everything each time (that's slow, O(N log N)). Use a min-heap fixed at size k=10 instead.

Start: Add first 10 notifications to the heap (O(k log k)).

For each new one:

Check if it's better than the worst (root) in the current top 10.

If yes, kick out the root and add the new one.

Heap fixes itself.

Time: O(N log k) total, super fast since k=10.

Space: Just O(k).

This keeps things quick even with tons of notifications, since we only do log operations on a tiny heap (10-20 items).

Implementation Details
Language: TypeScript (Node.js)

Logging: Uses custom Log middleware to track every API call and step, sends to test server.

API: Hits the protected evaluation-service/notifications endpoint with Bearer auth.