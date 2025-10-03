import React from 'react';
import {
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  CardHeader,
} from '@mui/material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

// Mock data - replace with real API data
const data = [
  { name: 'Mon', conversations: 40, satisfaction: 85 },
  { name: 'Tue', conversations: 35, satisfaction: 88 },
  { name: 'Wed', conversations: 50, satisfaction: 82 },
  { name: 'Thu', conversations: 45, satisfaction: 90 },
  { name: 'Fri', conversations: 55, satisfaction: 87 },
  { name: 'Sat', conversations: 30, satisfaction: 89 },
  { name: 'Sun', conversations: 25, satisfaction: 91 },
];

const metrics = [
  { title: 'Total Conversations', value: '280', unit: 'this week' },
  { title: 'Average Response Time', value: '45', unit: 'seconds' },
  { title: 'Customer Satisfaction', value: '87%', unit: 'positive' },
  { title: 'AI Resolution Rate', value: '75%', unit: 'resolved' },
];

export default function Dashboard() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      
      <Grid container spacing={3}>
        {metrics.map((metric) => (
          <Grid item xs={12} sm={6} md={3} key={metric.title}>
            <Paper
              sx={{
                p: 2,
                display: 'flex',
                flexDirection: 'column',
                height: 140,
              }}
            >
              <Typography color="textSecondary" gutterBottom>
                {metric.title}
              </Typography>
              <Typography variant="h4" component="div">
                {metric.value}
              </Typography>
              <Typography color="textSecondary">
                {metric.unit}
              </Typography>
            </Paper>
          </Grid>
        ))}

        <Grid item xs={12} md={8}>
          <Card>
            <CardHeader title="Weekly Conversation Volume" />
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart
                  data={data}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="conversations"
                    stroke="#8884d8"
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardHeader title="Customer Satisfaction" />
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart
                  data={data}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="satisfaction"
                    stroke="#82ca9d"
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}