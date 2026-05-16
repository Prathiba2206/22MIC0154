'use client';

import * as React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Navbar from '../../components/Navbar';
import NotificationCard from '../../components/NotificationCard';
import { fetchNotifications, Notification } from '../../services/api';
import { appLogger } from '../../utils/logger';

const WEIGHTS: Record<string, number> = {
    'Placement': 3,
    'Result': 2,
    'Event': 1
};

export default function PriorityInbox() {
  const [notifications, setNotifications] = React.useState<Notification[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [viewedIds, setViewedIds] = React.useState<Set<string>>(new Set());
  
  const [typeFilter, setTypeFilter] = React.useState<string>('All');
  const [limit, setLimit] = React.useState<number>(10);

  const loadData = React.useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchNotifications({ 
        notification_type: typeFilter === 'All' ? undefined : typeFilter,
      });

      const sorted = [...data].sort((a, b) => {
        const scoreA = WEIGHTS[a.Type] || 0;
        const scoreB = WEIGHTS[b.Type] || 0;
        if (scoreA !== scoreB) return scoreB - scoreA;
        return new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime();
      });

      setNotifications(sorted.slice(0, limit));
    } catch (e: any) {
      appLogger.error('Error loading priority data', { error: e.message });
    } finally {
      setLoading(false);
    }
  }, [typeFilter, limit]);

  React.useEffect(() => {
    const stored = localStorage.getItem('viewedNotifications');
    if (stored) {
      setViewedIds(new Set(JSON.parse(stored)));
    }
  }, []);

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  const handleMarkViewed = React.useCallback((id: string) => {
    setViewedIds(prev => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      localStorage.setItem('viewedNotifications', JSON.stringify(Array.from(next)));
      return next;
    });
  }, []);

  return (
    <>
      <Navbar />
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Priority Inbox
        </Typography>
        
        <Box display="flex" gap={2} mb={4} alignItems="center" bgcolor="white" p={2} borderRadius={1} boxShadow={1}>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Notification Type</InputLabel>
            <Select
              value={typeFilter}
              label="Notification Type"
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <MenuItem value="All">All Types</MenuItem>
              <MenuItem value="Placement">Placement</MenuItem>
              <MenuItem value="Result">Result</MenuItem>
              <MenuItem value="Event">Event</MenuItem>
            </Select>
          </FormControl>

          <TextField
            label="Top 'n' Limit"
            type="number"
            size="small"
            value={limit}
            onChange={(e) => setLimit(Math.max(1, parseInt(e.target.value) || 10))}
            inputProps={{ min: 1 }}
            sx={{ width: 120 }}
          />
        </Box>

        {loading ? (
          <Box display="flex" justifyContent="center" mt={4}>
            <CircularProgress />
          </Box>
        ) : (
          <Box mt={3}>
            {notifications.map(notification => (
              <NotificationCard 
                key={notification.ID} 
                notification={notification} 
                isViewed={viewedIds.has(notification.ID)}
                onMarkViewed={handleMarkViewed}
              />
            ))}
            {notifications.length === 0 && (
              <Typography color="text.secondary">No priority notifications match your criteria.</Typography>
            )}
          </Box>
        )}
      </Container>
    </>
  );
}
