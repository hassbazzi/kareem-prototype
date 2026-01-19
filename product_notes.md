# Product Notes

## Center Panel Header Behavior

The center panel header (`content-header`) displays details about the currently selected chat conversation or task, rather than generic mode labels.

### Behavior Details

- **Chats Mode**: When a chat is selected in the left sidebar, the header shows:
  - **Title**: The chat's title (e.g., "Explain replenishment variance")
  - **Subtitle**: The chat's meta information (e.g., "Yesterday", "2 days ago")
  - **Badge**: "Active" status indicator

- **Tasks Mode**: When a task is selected in the left sidebar, the header shows:
  - **Title**: The task's title (e.g., "Review non-replenishable claims (7 days)")
  - **Subtitle**: The task's full meta information (e.g., "Queued • High priority")
  - **Badge**: The task status extracted from the meta (e.g., "Queued")

The header updates dynamically when:
- The user switches between Chats and Tasks modes
- The user selects a different chat or task in the left sidebar
- A new chat or task is created

If no chat or task is selected (edge case), the header falls back to displaying generic mode-specific text.
