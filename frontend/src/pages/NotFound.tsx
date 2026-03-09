import React from 'react';
import { Box, Typography, Button, Stack } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "80vh",
    textAlign: "center",
    px: 3,
  },
  title: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontSize: { xs: '6rem', md: '10rem' },
  },
  btn: {
    px: 4,
    py: 1.5,
    borderRadius: 2,
    fontWeight: 700,
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  }
};

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box sx={styles.container}>
      <Typography
        variant="h1"
        fontWeight={900}
        sx={styles.title}
      >
        404
      </Typography>
      <Typography variant="h4" fontWeight={700} mb={2}>
        Page Not Found
      </Typography>
      <Typography color="text.secondary" maxWidth={500} mb={4}>
        The page you are looking for doesn't exist or has been moved. Let's get you back on track.
      </Typography>
      <Stack direction="row" spacing={2}>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/')}
          sx={styles.btn}
        >
          Go Home
        </Button>
      </Stack>
    </Box>
  );
};

export default NotFound;