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
  Placement: '#0067b8', // Microsoft Blue for action
  Result: '#d83b01',    // Microsoft Orange/Red
  Event: '#107c10',     // Microsoft Green
};

const TYPE_ICONS = {
  Placement: <WorkIcon sx={{ fontSize: 18 }} />,
  Result: <SchoolIcon sx={{ fontSize: 18 }} />,
  Event: <EventIcon sx={{ fontSize: 18 }} />,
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
    <Card 
      component="article"
      onClick={handleClick}
      aria-label={`${notification.Type} notification: ${notification.Message}`}
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      sx={{ 
        width: '100%', 
        mb: 3,
        cursor: 'pointer',
        bgcolor: isRead ? '#fcfcfc' : '#ffffff',
        border: '1px solid #e6e6e6',
        '&:hover': {
          boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
        }
      }}
    >
      <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
          <Typography 
            variant="caption" 
            sx={{ 
              fontWeight: 600, 
              color: TYPE_COLORS[notification.Type],
              fontSize: '13px'
            }}
          >
            {notification.Type}
          </Typography>
          <Typography variant="caption" sx={{ color: '#616161', fontSize: '12px' }}>
            {new Date(notification.Timestamp).toLocaleDateString()}
          </Typography>
        </Box>
        <Typography 
          variant="h6" 
          sx={{ 
            fontSize: '18px', 
            fontWeight: isRead ? 400 : 600,
            mb: 2,
            lineHeight: 1.4
          }}
        >
          {notification.Message}
        </Typography>
        <Typography 
          variant="button" 
          sx={{ 
            color: '#0067b8', 
            fontSize: '15px', 
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
            '&:after': {
              content: '">"',
              fontSize: '12px',
              ml: 0.5
            }
          }}
        >
          View details
        </Typography>
      </CardContent>
    </Card>
  );
}
