'use client';

import React from 'react';
import { Card, CardContent, Typography, Chip, Box, Badge } from '@mui/material';
import { Notification } from '../api/types';
import { useNotificationState } from '../context/NotificationContext';
import EventIcon from '@mui/icons-material/Event';
import SchoolIcon from '@mui/icons-material/School';
import WorkIcon from '@mui/icons-material/Work';

interface Props {
  notification: Notification;
}

const TYPE_COLORS = {
  Placement: '#2e7d32', // Green
  Result: '#ed6c02',    // Orange
  Event: '#0288d1',     // Blue
};

const TYPE_ICONS = {
  Placement: <WorkIcon fontSize="small" />,
  Result: <SchoolIcon fontSize="small" />,
  Event: <EventIcon fontSize="small" />,
};

export default function NotificationCard({ notification }: Props) {
  const { readIds, markAsRead } = useNotificationState();
  const isRead = readIds.has(notification.ID);

  const handleClick = () => {
    if (!isRead) {
      markAsRead(notification.ID);
    }
  };

  return (
    <Badge 
      color="error" 
      variant="dot" 
      invisible={isRead} 
      sx={{ width: '100%', mb: 2 }}
    >
      <Card 
        elevation={isRead ? 1 : 4}
        onClick={handleClick}
        sx={{ 
          width: '100%', 
          cursor: 'pointer',
          borderLeft: `6px solid ${TYPE_COLORS[notification.Type]}`,
          bgcolor: isRead ? '#fafafa' : '#ffffff',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: 6,
          },
        }}
      >
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {TYPE_ICONS[notification.Type]}
              <Typography variant="overline" sx={{ fontWeight: 'bold', color: TYPE_COLORS[notification.Type] }}>
                {notification.Type}
              </Typography>
            </Box>
            <Typography variant="caption" color="text.secondary">
              {new Date(notification.Timestamp).toLocaleString()}
            </Typography>
          </Box>
          <Typography variant="body1" sx={{ fontWeight: isRead ? 'normal' : 'bold' }}>
            {notification.Message}
          </Typography>
        </CardContent>
      </Card>
    </Badge>
  );
}
