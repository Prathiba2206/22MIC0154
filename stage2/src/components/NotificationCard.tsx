import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import { Notification } from '../services/api';

interface NotificationCardProps {
  notification: Notification;
  isViewed: boolean;
  onMarkViewed: (id: string) => void;
}

export default function NotificationCard({ notification, isViewed, onMarkViewed }: NotificationCardProps) {
  
  React.useEffect(() => {
    if (!isViewed) {
      const timer = setTimeout(() => onMarkViewed(notification.ID), 2000);
      return () => clearTimeout(timer);
    }
  }, [isViewed, notification.ID, onMarkViewed]);

  const getColor = (type: string) => {
    switch (type) {
      case 'Placement': return 'success';
      case 'Result': return 'info';
      case 'Event': return 'warning';
      default: return 'default';
    }
  };

  return (
    <Card 
      sx={{ 
        mb: 2, 
        borderLeft: isViewed ? '4px solid transparent' : '4px solid #1976d2',
        bgcolor: isViewed ? 'background.paper' : '#f0f7ff',
        transition: 'all 0.3s ease',
        boxShadow: isViewed ? 1 : 3
      }}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
          <Chip label={notification.Type} color={getColor(notification.Type) as any} size="small" />
          <Typography variant="caption" color="text.secondary">
            {new Date(notification.Timestamp).toLocaleString()}
          </Typography>
        </Box>
        <Typography variant="body1" sx={{ fontWeight: isViewed ? 'normal' : 'bold' }}>
          {notification.Message}
        </Typography>
      </CardContent>
    </Card>
  );
}
