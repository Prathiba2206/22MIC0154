# Campus Notifications Evaluation

## Stage 1
* Wrote a Node script to grab notifications from the API endpoint
* Had to add a fallback mock data setup because the API throws a 401 error right now
* Created sorting logic: it checks Weight first (Placement > Result > Event), and if there's a tie, it looks at the timestamp to get the newest one
* Filtered down to the top 10 items
* Used a custom logger instead of console.log to follow instructions
* Note: if this was a real production app with live streaming data, I'd definitely use a Min-Heap data structure to keep track of the top 10 without slowing down the app

## Stage 2
* Set up a Next.js app using App Router
* Strictly stuck to Material UI (MUI) for the design
* Removed tailwind entirely
* Built the main page to show everything from the service wrapper
* Created the priority page with dropdowns for Notification Type and a number input for the limit
* Used local storage to track what's been read so the UI can highlight unread stuff
* Swapped out native console logs for a custom FrontendLogger class
