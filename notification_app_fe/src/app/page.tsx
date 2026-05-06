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
      /**
       * Primary Data Fetch:
       * Retrieves all notifications filtered by type.
       * Uses the server-side proxy to handle cross-origin authentication.
       */
      const data = await fetchNotifications({ 
        notification_type: filter === "All" ? undefined : filter,
        limit: 10 // Respecting API constraints
      });
      setNotifications(data.notifications);
      setError(null);
    } catch (err: any) {
      setError("Unable to sync notifications. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, [filter]);

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, sm: 8 } }}>
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between', 
        alignItems: { xs: 'flex-start', sm: 'flex-end' }, 
        gap: 4,
        mb: 8 
      }}>
        <Box>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 600, mb: 1 }}>
            All Notifications
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Stay updated with the latest campus activities and announcements.
          </Typography>
        </Box>
        
        <FormControl variant="standard" sx={{ minWidth: 200 }}>
          <InputLabel id="filter-label" sx={{ fontSize: '14px' }}>Filter by Category</InputLabel>
          <Select
            labelId="filter-label"
            value={filter}
            onChange={(e) => setFilter(e.target.value as NotificationType)}
            sx={{ fontSize: '15px', fontWeight: 600 }}
          >
            <MenuItem value="All">All Notifications</MenuItem>
            <MenuItem value="Placement">Placements</MenuItem>
            <MenuItem value="Result">Results</MenuItem>
            <MenuItem value="Event">Events</MenuItem>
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
