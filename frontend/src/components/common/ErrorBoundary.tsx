import { Component, ErrorInfo, ReactNode } from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

const styles = {
  paper: {
    p: 5,
    textAlign: 'center',
    borderRadius: 4,
    maxWidth: 500,
  },
  icon: { fontSize: 64, mb: 2 },
  errorBox: { textAlign: 'left', overflowX: 'auto' },
  btn: { fontWeight: 600, borderRadius: 2 },
};

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: undefined });
    window.location.href = '/';
  };

  public render() {
    if (this.state.hasError) {
      return (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight="100vh"
          bgcolor="background.default"
          p={3}
        >
          <Paper
            elevation={3}
            sx={styles.paper}
          >
            <ErrorOutlineIcon color="error" sx={styles.icon} />
            <Typography variant="h4" fontWeight={700} mb={2}>
              Oops! Something went wrong.
            </Typography>
            <Typography color="text.secondary" mb={4}>
              An unexpected error occurred in the application. Please try refreshing the page or navigating back to the home page.
            </Typography>
            {this.state.error && (
              <Box
                bgcolor="error.light"
                color="error.contrastText"
                p={2}
                borderRadius={2}
                mb={4}
                sx={styles.errorBox}
              >
                <Typography variant="body2" fontFamily="monospace">
                  {this.state.error.message}
                </Typography>
              </Box>
            )}
            <Button
              variant="contained"
              size="large"
              onClick={this.handleReset}
              sx={styles.btn}
            >
              Back to Home
            </Button>
          </Paper>
        </Box>
      );
    }

    return this.props.children;
  }
}
