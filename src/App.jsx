import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  Paper,
  Divider,
  IconButton,
  Snackbar,
  Alert,
  Skeleton
} from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import EmailIcon from "@mui/icons-material/Email";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import axios from "axios";

function App() {
  const [mode, setMode] = useState(
    localStorage.getItem("theme") || "light"
  );

  const [emailContent, setEmailContent] = useState("");
  const [tone, setTone] = useState("");
  const [generatedReply, setGeneratedReply] = useState("");
  const [loading, setLoading] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success"
  });

  useEffect(() => {
    localStorage.setItem("theme", mode);
  }, [mode]);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: { main: "#667eea" }
        },
        shape: { borderRadius: 12 }
      }),
    [mode]
  );

  const handleSubmit = async () => {
    setLoading(true);
    setGeneratedReply("");

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/api/email/generate`,
        { emailContent, tone }
      );

      setGeneratedReply(
        typeof response.data === "string"
          ? response.data
          : JSON.stringify(response.data)
      );

      setSnackbar({
        open: true,
        message: "Reply generated successfully!",
        severity: "success"
      });
    } catch {
      setSnackbar({
        open: true,
        message: "Backend not reachable. Please try again.",
        severity: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Box
        sx={{
          minHeight: "100vh",
          background:
            mode === "light"
              ? "linear-gradient(135deg, #667eea, #764ba2)"
              : "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
          py: 6
        }}
      >
        <Container maxWidth="md">
          <Paper elevation={10} sx={{ p: 4 }}>
            {/* Header */}
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mb={2}
            >
              <Box display="flex" alignItems="center" gap={1}>
                <EmailIcon color="primary" fontSize="large" />
                <Typography variant="h4" fontWeight="bold">
                  AI Email Reply Generator
                </Typography>
              </Box>

              <IconButton
                onClick={() =>
                  setMode(mode === "light" ? "dark" : "light")
                }
              >
                {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
              </IconButton>
            </Box>

            <Typography color="text.secondary" mb={3}>
              Paste an email and generate a smart AI-powered reply.
            </Typography>

            <Divider sx={{ mb: 3 }} />

            <TextField
              fullWidth
              multiline
              rows={6}
              label="Original Email"
              value={emailContent}
              onChange={(e) => setEmailContent(e.target.value)}
              sx={{ mb: 3 }}
            />

            <FormControl fullWidth sx={{ mb: 3 }}>
              <InputLabel>Tone (Optional)</InputLabel>
              <Select
                value={tone}
                label="Tone (Optional)"
                onChange={(e) => setTone(e.target.value)}
              >
                <MenuItem value="">None</MenuItem>
                <MenuItem value="professional">Professional</MenuItem>
                <MenuItem value="friendly">Friendly</MenuItem>
                <MenuItem value="casual">Casual</MenuItem>
              </Select>
            </FormControl>

            <Button
              fullWidth
              size="large"
              variant="contained"
              disabled={!emailContent || loading}
              onClick={handleSubmit}
            >
              Generate AI Reply
            </Button>

            {/* Loading Skeleton */}
            {loading && (
              <Box mt={4}>
                <Skeleton variant="text" height={30} width="40%" />
                <Skeleton variant="rectangular" height={120} />
                <Skeleton variant="rectangular" height={120} sx={{ mt: 2 }} />
              </Box>
            )}

            {/* Generated Reply */}
            {generatedReply && !loading && (
              <Box mt={4}>
                <Typography variant="h6" mb={1}>
                  Generated Reply
                </Typography>

                <TextField
                  fullWidth
                  multiline
                  rows={6}
                  value={generatedReply}
                  InputProps={{ readOnly: true }}
                />

                <Button
                  startIcon={<ContentCopyIcon />}
                  sx={{ mt: 2 }}
                  variant="outlined"
                  onClick={() =>
                    navigator.clipboard.writeText(generatedReply)
                  }
                >
                  Copy to Clipboard
                </Button>
              </Box>
            )}
          </Paper>
        </Container>

        {/* 🌟 PREMIUM TRADEMARK */}
        <Box textAlign="center" mt={7} sx={{ userSelect: "none" }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              letterSpacing: "0.18em",
              background: "linear-gradient(90deg, #ffecd2, #fcb69f)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textTransform: "uppercase",
              textShadow: "0 0 22px rgba(255,236,210,0.45)"
            }}
          >
            Prashant Chaudharyy
          </Typography>

        <Typography
  component="a"
  href="https://www.linkedin.com/in/prashant-chaudhary-a87a68397/"
  target="_blank"
  rel="noopener noreferrer"
  variant="caption"
  sx={{
    display: "inline-block",
    mt: 0.7,
    letterSpacing: "0.15em",
    color: "rgba(255,255,255,0.85)",
    textDecoration: "none",
    transition: "all 0.3s ease",
    "&:hover": {
      color: "#0A66C2",
      textShadow: "0 0 12px rgba(10,102,194,0.6)"
    }
  }}
>
  Prashant Chaudhary Linkedin
</Typography>

        </Box>

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            severity={snackbar.severity}
            variant="filled"
            onClose={() => setSnackbar({ ...snackbar, open: false })}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </ThemeProvider>
  );
}

export default App;
