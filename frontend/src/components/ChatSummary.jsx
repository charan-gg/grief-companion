import { Paper, Typography } from "@mui/material";

const ChatSummary = ({ summary }) => {
  if (!summary) return null;

  return (
    <Paper sx={{ mt: 4, p: 3, backgroundColor: "#f5f5f5" }}>
      <Typography variant="h6" gutterBottom>
        AI Mood Summary
      </Typography>
      <Typography>{summary}</Typography>
    </Paper>
  );
};

export default ChatSummary;
