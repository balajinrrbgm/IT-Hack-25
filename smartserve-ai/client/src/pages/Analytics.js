import React, { useEffect, useState } from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';
import axios from 'axios';

export default function Analytics() {
  const [loading, setLoading] = useState(true);
  const [url, setUrl] = useState('');

  useEffect(() => {
    const fetchDashboardUrl = async () => {
      try {
        const response = await axios.post('http://localhost:5000/api/analytics/dashboard', {
          awsAccountId: process.env.REACT_APP_AWS_ACCOUNT_ID,
          dashboardId: process.env.REACT_APP_QUICKSIGHT_DASHBOARD_ID,
          userId: 'default', // Replace with actual user ID in production
        });
        setUrl(response.data.url);
      } catch (error) {
        console.error('Error fetching dashboard URL:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardUrl();
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="100%">
        <CircularProgress />
      </Box>
    );
  }

  if (!url) {
    return (
      <Box>
        <Typography variant="h6" color="error">
          Error loading analytics dashboard
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ height: 'calc(100vh - 100px)' }}>
      <iframe
        title="QuickSight Dashboard"
        src={url}
        frameBorder="0"
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
        }}
        allowFullScreen
      />
    </Box>
  );
}