# SyncDoc - Collaborative Editing Test Report

**Date:** 25 December 2026  
**Project:** SyncDoc - Collaborative Document Engine with AST Conflict Resolution

## Objective
To verify real-time collaborative editing and user presence across multiple browser tabs using Yjs and WebSocket.

## Test Environment
- Frontend: React + Vite
- Collaboration: Yjs
- Communication: WebSocket
- Backend: Node.js + Express
- Database: MongoDB

## Test Results

| Test Case | Expected Result | Status |
|---|---|---|
| Heading synchronization | Changes appear in the second tab | PASS |
| Paragraph synchronization | Changes appear in the second tab | PASS |
| Code block synchronization | New code block and its content synchronize | PASS |
| Add block synchronization | Newly added blocks appear in both tabs | PASS |
| Delete block synchronization | Deleted blocks disappear in both tabs | PASS |
| Collaborator presence | Online count reflects connected tabs | PASS |
| Awareness cleanup | Online count returns to 1 after closing the other tab | PASS |

## Observations
- Changes made in one browser tab were reflected in the other tab.
- Heading, paragraph, and code blocks synchronized successfully.
- Block addition and deletion were reflected across both tabs.
- Collaborator presence updated when tabs connected or disconnected.
- After closing both tabs and reopening one, the online count settled at 1 within approximately 5 seconds.

## Conclusion
Real-time collaborative editing and collaborator presence were successfully tested across two browser tabs. All listed test cases passed.
