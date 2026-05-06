'use client';

import React, { useEffect, useState } from 'react';
import { Container, Typography, Box, Select, MenuItem, FormControl, InputLabel, CircularProgress, Alert } from '@mui/material';
import { fetchNotifications } from '@/api/notifications';
import { Notification, NotificationType } from '@/api/types';
import NotificationCard from '@/components/NotificationCard';

/**
 * Priority Ranking Logic:
 * 1. Weight-based importance: Placement (3) > Result (2) > Event (1)
 * 2. Recency-based sorting: Newer notifications appear first within the same weight class
 */
const TYPE_WEIGHTS: Record<string, number> = {
  "Placement": 3,
  "Result": 2,
  "Event": 1
};

export default function PriorityInbox() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [limit, setLimit] = useState<number>(10);
  const [typeFilter, setTypeFilter] = useState<NotificationType>("All");

  const loadPriorityNotifications = async () => {
    setLoading(true);
    try {
      /**
       * Fetch data from the local proxy to bypass CORS restrictions.
       * The proxy handles authorization server-side.
       */
      const data = await fetchNotifications({ 
        notification_type: typeFilter === "All" ? undefined : typeFilter,
        limit: 10 // Respecting API constraints (max 10)
      });

      // Apply priority sorting: Weight (Primary) then Timestamp (Secondary)
      const sorted = [...data.notifications].sort((a, b) => {
        const weightA = TYPE_WEIGHTS[a.Type] || 0;
        const weightB = TYPE_WEIGHTS[b.Type] || 0;
        
        if (weightA !== weightB) {
          return weightB - weightA; // Higher weight first
        }
        
        // If weights are equal, sort by newest first
        return new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime();
      }).slice(0, limit);

      setNotifications(sorted);
      setError(null);
    } catch (err: any) {
      setError("Unable to load priority inbox. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPriorityNotifications();
  }, [limit, typeFilter]);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'flex-start', gap: 2, mb: 4 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>Priority Inbox</Typography>
          <Typography variant="body2" color="text.secondary">Top notifications ranked by importance and recency</Typography>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 2, width: { xs: '100%', sm: 'auto' } }}>
          <FormControl size="small" sx={{ minWidth: 100 }}>
            <InputLabel id="limit-label">Show Top</InputLabel>
            <Select
              labelId="limit-label"
              value={limit}
              label="Show Top"
              onChange={(e) => setLimit(Number(e.target.value))}
            >
              <MenuItem value={10}>Top 10</MenuItem>
              <MenuItem value={15}>Top 15</MenuItem>
              <MenuItem value={20}>Top 20</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel id="filter-label">Type</InputLabel>
            <Select
              labelId="filter-label"
              value={typeFilter}
              label="Type"
              onChange={(e) => setTypeFilter(e.target.value as NotificationType)}
            >
              <MenuItem value="All">All Types</MenuItem>
              <MenuItem value="Placement">Placement Only</MenuItem>
              <MenuItem value="Result">Result Only</MenuItem>
              <MenuItem value="Event">Event Only</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 10 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error">{error}</Alert>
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
