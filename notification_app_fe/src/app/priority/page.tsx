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
  const [drawerOpen, setDrawerOpen] = useState(false);

  const loadPriorityNotifications = async () => {
    setLoading(true);
    try {
      const data = await fetchNotifications({ 
        notification_type: typeFilter === "All" ? undefined : typeFilter,
        limit: 10 
      });

      const sorted = [...data.notifications].sort((a, b) => {
        const weightA = TYPE_WEIGHTS[a.Type] || 0;
        const weightB = TYPE_WEIGHTS[b.Type] || 0;
        if (weightA !== weightB) return weightB - weightA;
        return new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime();
      }).slice(0, limit);

      setNotifications(sorted);
      setError(null);
    } catch (err: any) {
      setError("Unable to load priority inbox.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPriorityNotifications();
  }, [limit, typeFilter]);

  const handleFilterSelect = (val: NotificationType) => {
    setTypeFilter(val);
    setDrawerOpen(false);
  };

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, sm: 8 } }}>
      <Box sx={{ 
        display: 'flex', 
        flexDirection: 'row',
        justifyContent: 'space-between', 
        alignItems: 'flex-start', 
        gap: 2,
        mb: 8 
      }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 600, fontSize: { xs: '24px', sm: '32px' } }}>Priority Inbox</Typography>
          <Typography variant="body1" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
            Top notifications ranked by importance and recency
          </Typography>
        </Box>
        
        {/* Desktop Controls */}
        <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 2 }}>
          <FormControl variant="standard" sx={{ minWidth: 100 }}>
            <InputLabel id="limit-label" sx={{ fontSize: '14px' }}>Show Top</InputLabel>
            <Select
              labelId="limit-label"
              value={limit}
              onChange={(e) => setLimit(Number(e.target.value))}
              sx={{ fontSize: '15px', fontWeight: 600 }}
            >
              <MenuItem value={10}>Top 10</MenuItem>
              <MenuItem value={15}>Top 15</MenuItem>
              <MenuItem value={20}>Top 20</MenuItem>
            </Select>
          </FormControl>

          <FormControl variant="standard" sx={{ minWidth: 150 }}>
            <InputLabel id="filter-label" sx={{ fontSize: '14px' }}>Category</InputLabel>
            <Select
              labelId="filter-label"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as NotificationType)}
              sx={{ fontSize: '15px', fontWeight: 600 }}
            >
              <MenuItem value="All">All Types</MenuItem>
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
        ModalProps={{ keepMounted: true }}
        PaperProps={{ 
          sx: { 
            width: { xs: '90%', sm: '400px' }, 
            height: '50vh', 
            top: '25vh', 
            right: { xs: 10, sm: 20 },
            borderRadius: '2px',
            border: '1px solid #e6e6e6',
            boxShadow: '0 24px 54px rgba(0,0,0,0.15)',
            p: 0,
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto'
          } 
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: '#f2f2f2' }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Priority Filter</Typography>
          <IconButton onClick={() => setDrawerOpen(false)} size="small">
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
        
        <Box sx={{ p: 2 }}>
          <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', ml: 1 }}>Category</Typography>
          <List sx={{ p: 0 }}>
            {["All", "Placement", "Result", "Event"].map((val) => (
              <ListItem key={val} disablePadding>
                <ListItemButton 
                  onClick={() => handleFilterSelect(val as NotificationType)}
                  selected={typeFilter === val}
                  sx={{ 
                    '&.Mui-selected': {
                      bgcolor: '#ffffff',
                      color: '#0067b8',
                      borderLeft: '4px solid #0067b8',
                    }
                  }}
                >
                  <ListItemText primary={val === "All" ? "All Categories" : val + "s"} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Box sx={{ mt: 3 }}>
            <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', ml: 1 }}>Display Limit</Typography>
            <List sx={{ p: 0 }}>
              {[10, 15, 20].map((val) => (
                <ListItem key={val} disablePadding>
                  <ListItemButton 
                    onClick={() => { setLimit(val); setDrawerOpen(false); }}
                    selected={limit === val}
                    sx={{ 
                      '&.Mui-selected': {
                        bgcolor: '#ffffff',
                        color: '#0067b8',
                        borderLeft: '4px solid #0067b8',
                      }
                    }}
                  >
                    <ListItemText primary={`Top ${val} Notifications`} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Box>
        </Box>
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
