'use client';

import * as React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Navbar from '../components/Navbar';
import NotificationCard from '../components/NotificationCard';
import { fetchNotifications, Notification } from '../services/api';

export default function Home() {
  const [notifications, setNotifications] = React.useState<Notification[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [viewedIds, setViewedIds] = React.useState<Set<string>>(new Set());

  React.useEffect(() => {
    const stored = localStorage.getItem('viewedNotifications');
    if (stored) {
      setViewedIds(new Set(JSON.parse(stored)));
    }

    fetchNotifications().then(data => {
      setNotifications(data);
      setLoading(false);
    });
  }, []);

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
          All Notifications
        </Typography>
        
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
              <Typography color="text.secondary">No notifications available.</Typography>
            )}
          </Box>
        )}
      </Container>
    </>
  );
}
