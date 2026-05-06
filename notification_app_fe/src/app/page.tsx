'use client';

import React, { useEffect, useState } from 'react';
import { 
  Container, Typography, Box, Select, MenuItem, FormControl, InputLabel, 
  CircularProgress, Alert, IconButton, Drawer, List, ListItem, ListItemButton, 
  ListItemText, Divider 
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import CloseIcon from '@mui/icons-material/Close';
import { fetchNotifications } from '@/api/notifications';
import { Notification, NotificationType } from '@/api/types';
import NotificationCard from '@/components/NotificationCard';

export default function AllNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<NotificationType>("All");
  const [drawerOpen, setDrawerOpen] = useState(false);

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
      setError("Unable to sync notifications. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, [filter]);

  const handleFilterSelect = (val: NotificationType) => {
    setFilter(val);
    setDrawerOpen(false);
  };

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, sm: 8 } }}>
      <Box sx={{ 
        display: 'flex', 
        flexDirection: 'row',
        justifyContent: 'space-between', 
        alignItems: 'flex-end', 
        gap: 2,
        mb: 8 
      }}>
        <Box>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 600, mb: 1, fontSize: { xs: '24px', sm: '32px' } }}>
            All Notifications
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
            Stay updated with the latest campus activities and announcements.
          </Typography>
        </Box>
        
        {/* Desktop Filter */}
        <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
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

        {/* Mobile Hamburger Filter */}
        <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
          <IconButton 
            onClick={() => setDrawerOpen(true)} 
            sx={{ border: '1px solid #e6e6e6', borderRadius: '4px' }}
            aria-label="Filter notifications"
          >
            <FilterListIcon />
          </IconButton>
        </Box>
      </Box>

      {/* Mobile Floating Filter Card */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        ModalProps={{ keepMounted: true }} // Better performance
        PaperProps={{ 
          sx: { 
            width: { xs: '90%', sm: '400px' }, 
            height: '50vh', 
            top: '25vh', 
            right: { xs: 10, sm: 20 },
            borderRadius: '2px', // Microsoft's sharper corners
            border: '1px solid #e6e6e6',
            boxShadow: '0 24px 54px rgba(0,0,0,0.15)',
            p: 0, // Remove padding to allow full-width list items
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
          } 
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: '#f2f2f2' }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Filter Categories</Typography>
          <IconButton onClick={() => setDrawerOpen(false)} size="small">
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
        <List sx={{ p: 0 }}>
          {["All", "Placement", "Result", "Event"].map((val) => (
            <ListItem key={val} disablePadding>
              <ListItemButton 
                onClick={() => handleFilterSelect(val as NotificationType)}
                selected={filter === val}
                sx={{ 
                  py: 2,
                  px: 3,
                  '&.Mui-selected': {
                    bgcolor: '#ffffff',
                    color: '#0067b8',
                    borderLeft: '4px solid #0067b8',
                    '&:hover': { bgcolor: '#f2f2f2' }
                  },
                  '&:hover': { bgcolor: '#f2f2f2' }
                }}
              >
                <ListItemText 
                  primary={val === "All" ? "All Notifications" : val + "s"} 
                  primaryTypographyProps={{ 
                    fontSize: '15px', 
                    fontWeight: filter === val ? 600 : 400 
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>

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
