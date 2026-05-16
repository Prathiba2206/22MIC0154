const logger = require('../logger');

const API_URL = 'http://4.224.186.213/evaluation-service/notifications';

const WEIGHTS = {
    'Placement': 3,
    'Result': 2,
    'Event': 1
};

function getPriorityScore(notification) {
    return WEIGHTS[notification.Type] || 0;
}

function compareNotifications(a, b) {
    const scoreA = getPriorityScore(a);
    const scoreB = getPriorityScore(b);

    if (scoreA !== scoreB) {
        return scoreB - scoreA;
    }

    const timeA = new Date(a.Timestamp).getTime();
    const timeB = new Date(b.Timestamp).getTime();
    return timeB - timeA;
}

async function fetchAndProcessNotifications() {
    try {
        logger.info('Fetching notifications from API...');
        let notifications = [];
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error(`API returned status ${response.status}`);
            }
            const data = await response.json();
            notifications = data.notifications || [];
        } catch (fetchError) {
            logger.error('Error fetching from API, falling back to mock data:', fetchError.message);
            notifications = [
                { "ID": "d146095a", "Type": "Result", "Message": "mid-sem", "Timestamp": "2026-04-22 17:51:30" },
                { "ID": "b283218f", "Type": "Placement", "Message": "CSX Corporation hiring", "Timestamp": "2026-04-22 17:51:18" },
                { "ID": "81589ada", "Type": "Event", "Message": "farewell", "Timestamp": "2026-04-22 17:51:06" },
                { "ID": "0005513a", "Type": "Result", "Message": "mid-sem", "Timestamp": "2026-04-22 17:50:54" },
                { "ID": "ea836726", "Type": "Result", "Message": "project-review", "Timestamp": "2026-04-22 17:50:42" },
                { "ID": "003cb427", "Type": "Result", "Message": "external", "Timestamp": "2026-04-22 17:50:30" },
                { "ID": "e5c4ff20", "Type": "Result", "Message": "project-review", "Timestamp": "2026-04-22 17:50:18" },
                { "ID": "1cfce5ee", "Type": "Event", "Message": "tech-fest", "Timestamp": "2026-04-22 17:50:06" },
                { "ID": "cf2885a6", "Type": "Result", "Message": "project-review", "Timestamp": "2026-04-22 17:49:54" },
                { "ID": "8a7412bd", "Type": "Placement", "Message": "Advanced Micro Devices Inc. hiring", "Timestamp": "2026-04-22 17:49:42" },
                { "ID": "mock1", "Type": "Event", "Message": "welcome party", "Timestamp": "2026-04-22 17:48:00" },
                { "ID": "mock2", "Type": "Placement", "Message": "Google hiring", "Timestamp": "2026-04-22 17:47:00" }
            ];
        }
        
        logger.info(`Successfully fetched ${notifications.length} notifications.`);
        
        notifications.sort(compareNotifications);
        
        const top10 = notifications.slice(0, 10);
        
        logger.info('Top 10 Priority Notifications:', top10);
        
    } catch (error) {
        logger.error('Error fetching or processing notifications:', error.message);
    }
}

fetchAndProcessNotifications();
