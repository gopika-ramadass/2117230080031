'use client';

import React, { useEffect, useState } from 'react';
import { Container, Typography, Box, Select, MenuItem, FormControl, InputLabel, CircularProgress, Alert } from '@mui/material';
import { fetchNotifications } from '@/api/notifications';
import { Notification, NotificationType } from '@/api/types';
import NotificationCard from '@/components/NotificationCard';

export default function AllNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<NotificationType>("All");

  const loadNotifications = async () => {
    setLoading(true);
    try {
      const data = await fetchNotifications({ 
        notification_type: filter === "All" ? undefined : filter,
        limit: 10 
      });
      setNotifications(data.notifications);
      setError(null);
    } catch (err: any) {
      setError("Failed to load notifications. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, [filter]);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>All Notifications</Typography>
        
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel id="filter-label">Filter by Type</InputLabel>
          <Select
            labelId="filter-label"
            value={filter}
            label="Filter by Type"
            onChange={(e) => setFilter(e.target.value as NotificationType)}
          >
            <MenuItem value="All">All Types</MenuItem>
            <MenuItem value="Placement">Placement</MenuItem>
            <MenuItem value="Result">Result</MenuItem>
            <MenuItem value="Event">Event</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 10 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : notifications.length === 0 ? (
        <Typography align="center" color="text.secondary" sx={{ my: 10 }}>
          No notifications found for the selected filter.
        </Typography>
      ) : (
        <Box>
          {notifications.map((n) => (
            <NotificationCard key={n.ID} notification={n} />
          ))}
        </Box>
      )}
    </Container>
  );
}
