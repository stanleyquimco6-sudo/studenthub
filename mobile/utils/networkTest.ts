/**
 * Network State Testing Utility
 * 
 * This file contains instructions and helpers for testing network state handling
 * in the StudentHub mobile application.
 * 
 * Test Scenarios:
 * 1. No Internet Connection
 * 2. Slow Connection
 * 3. Network Timeout (Render Cold Start)
 * 4. Server Errors (5xx)
 * 5. Validation Errors (422)
 * 6. Unauthorized (401)
 * 7. Successful Retry After Network Recovery
 * 8. Render Server Waking Up (502/503)
 */

export const NETWORK_TEST_SCENARIOS = {
  /**
   * Test 1: No Internet Connection
   * 
   * Steps:
   * 1. Enable airplane mode on your device
   * 2. Navigate to any screen that fetches data (Tasks, Notes, Grades, Dashboard)
   * 3. Observe:
   *    - Red "No Internet Connection" banner appears at the top
   *    - Error alert shows "Please check your internet connection."
   *    - Retry button is available
   * 4. Disable airplane mode
   * 5. Observe:
   *    - Banner disappears
   *    - Click Retry to reload data
   * 6. Data should load successfully
   */
  NO_INTERNET: {
    name: 'No Internet Connection',
    steps: [
      'Enable airplane mode',
      'Navigate to Tasks/Notes/Grades screen',
      'Observe network banner and error alert',
      'Disable airplane mode',
      'Click Retry button',
      'Verify data loads',
    ],
    expectedBehavior: [
      'Red network banner displays at top',
      'Error message: "Please check your internet connection."',
      'Retry button available',
      'Banner disappears when connection restored',
      'Data reloads on retry',
    ],
  },

  /**
   * Test 2: Render Server Waking Up (Cold Start)
   * 
   * Steps:
   * 1. Stop using the app for 15+ minutes (Render free tier spin-down)
   * 2. Navigate to any screen that fetches data
   * 3. Observe:
   *    - Request may timeout (after ~30 seconds)
   *    - Error message: "StudentHub server is waking up. Please try again in a moment."
   *    - Retry button is available
   * 4. Wait 30-60 seconds
   * 5. Click Retry
   * 6. Server should respond
   */
  RENDER_COLD_START: {
    name: 'Render Server Cold Start (502/503)',
    steps: [
      'Wait 15+ minutes to trigger Render spin-down',
      'Navigate to any data-fetching screen',
      'Wait for timeout (~30 seconds)',
      'Observe error message about server waking up',
      'Wait 30-60 seconds',
      'Click Retry',
      'Verify server responds and data loads',
    ],
    expectedBehavior: [
      'Loading spinner shows for 30 seconds',
      'Friendly message about server waking up',
      'Retry button available',
      'After 30-60 seconds, retry succeeds',
      'Data loads successfully',
    ],
  },

  /**
   * Test 3: Slow Connection
   * 
   * Steps (Android):
   * 1. Open Developer Options (Settings > About > Build > tap 7x)
   * 2. Scroll to Networking and find "Network Speed Throttling"
   * 3. Set to "HSPA (3G)" or similar
   * 4. Navigate to any data-fetching screen
   * 5. Observe:
   *    - Yellow "Slow Connection" banner appears
   *    - Loading spinner shows as data loads
   *    - Displays connected via "Cellular (slow)"
   * 
   * Steps (iOS Simulator):
   * 1. In Simulator, go to Debug > Location > None
   * 2. Use Xcode's Network Link Conditioner
   * 3. Set to "3G" or similar slow network
   */
  SLOW_CONNECTION: {
    name: 'Slow Connection Detection',
    steps: [
      'Enable network throttling (3G)',
      'Navigate to any data-fetching screen',
      'Observe yellow banner indicating slow connection',
      'Wait for data to load slowly',
      'Banner shows connection type (Cellular)',
    ],
    expectedBehavior: [
      'Yellow network banner appears',
      'Banner shows "Slow Connection"',
      'Data loads but takes longer',
      'Loading indicator visible during fetch',
      'No errors if connection is active',
    ],
  },

  /**
   * Test 4: Request Timeout
   * 
   * Steps:
   * 1. Turn on WiFi but block internet (use router settings or Fiddler proxy)
   * 2. Navigate to any data-fetching screen
   * 3. Wait ~30 seconds
   * 4. Observe:
   *    - Timeout error after request duration
   *    - Error message: "Connecting to StudentHub server..."
   *    - Retry button available
   * 5. Restore internet
   * 6. Click Retry
   * 7. Data should load
   */
  TIMEOUT: {
    name: 'Request Timeout / Render Cold Start',
    steps: [
      'Block internet (router/proxy)',
      'Navigate to data-fetching screen',
      'Wait 30 seconds for timeout',
      'Observe timeout error message',
      'Restore internet connection',
      'Click Retry',
      'Verify data loads',
    ],
    expectedBehavior: [
      'Loading spinner shows',
      'After 30 seconds: timeout error',
      'Message: "Connecting to StudentHub server..."',
      'Retry button available',
      'Data loads after retry',
    ],
  },

  /**
   * Test 5: Validation Error (422)
   * 
   * Steps:
   * 1. Create a new task with empty title
   * 2. Try to submit
   * 3. Observe:
   *    - Error alert shows validation message
   *    - Message: "Please check your input."
   *    - No retry button (not retryable)
   * 4. Fix the input
   * 5. Submit again
   * 6. Task created successfully
   */
  VALIDATION_ERROR: {
    name: 'Validation Error (422)',
    steps: [
      'Try to create task with empty title',
      'Observe validation error message',
      'Error is NOT retryable',
      'Fix input and submit again',
      'Task created successfully',
    ],
    expectedBehavior: [
      'Error alert with specific field error',
      'Message indicates validation failure',
      'No retry button (not retryable)',
      'User can fix and resubmit',
    ],
  },

  /**
   * Test 6: Unauthorized (401)
   * 
   * Steps:
   * 1. Manually delete the auth token from device storage
   * 2. Navigate to any protected screen
   * 3. Observe:
   *    - Error: "Your session has expired. Please log in again."
   *    - App redirects to login screen
   *    - No retry button
   * 4. Log in again
   * 5. Access screens normally
   */
  UNAUTHORIZED: {
    name: 'Unauthorized / Session Expired (401)',
    steps: [
      'Delete auth token manually (or let it expire)',
      'Navigate to protected screen',
      'Observe session expired error',
      'App should redirect to login',
      'Log in again',
      'Access screens normally',
    ],
    expectedBehavior: [
      'Error: "Your session has expired"',
      'App redirects to login screen',
      'No retry button (not retryable)',
      'User must log in again',
    ],
  },

  /**
   * Test 7: Successful Retry After Network Recovery
   * 
   * Steps:
   * 1. Turn on airplane mode
   * 2. Navigate to Tasks screen
   * 3. See error alert and banner
   * 4. Turn off airplane mode (wait 2-3 seconds)
   * 5. Click Retry button
   * 6. Observe:
   *    - Loading spinner shows
   *    - Request succeeds
   *    - Data loads and displays
   *    - Error alert closes
   * 7. Swipe down to refresh
   * 8. Data refreshes successfully
   */
  RECOVERY: {
    name: 'Recovery After Network Restoration',
    steps: [
      'Enable airplane mode',
      'Navigate to Tasks screen',
      'See error and banner',
      'Disable airplane mode',
      'Click Retry button',
      'Verify data loads successfully',
      'Swipe to refresh',
      'Data refreshes without errors',
    ],
    expectedBehavior: [
      'Error shown when offline',
      'Banner shows "No Internet Connection"',
      'Error banner removes when online',
      'Retry button works',
      'Data loads after retry',
      'Refresh works normally',
      'No errors after recovery',
    ],
  },

  /**
   * Test 8: Duplicate Request Prevention
   * 
   * Steps:
   * 1. Navigate to Tasks screen
   * 2. While loading, quickly click Create Task button multiple times
   * 3. Observe:
   *    - Only one task created (not duplicated)
   *    - Duplicate submissions prevented
   * 4. Try the same with Refresh
   * 5. Only one refresh request made
   */
  DUPLICATE_PREVENTION: {
    name: 'Duplicate Request Prevention',
    steps: [
      'Navigate to Tasks screen (loading)',
      'Click Create Task multiple times rapidly',
      'Verify only one task is created',
      'Try rapid refresh swipes',
      'Verify only one refresh request',
    ],
    expectedBehavior: [
      'No duplicate task created',
      'Only one refresh API call made',
      'Second requests ignored',
      'User sees indication that action is pending',
    ],
  },
};

/**
 * Quick Test Checklist
 * Use this to verify all network state handling works
 */
export const QUICK_TEST_CHECKLIST = `
📱 NETWORK STATE HANDLING - QUICK TEST CHECKLIST
================================================

Before each test:
✓ Ensure backend is running (Render API: https://studenthubv1.onrender.com/api)
✓ Ensure app is built with latest code
✓ Clear app data between major tests (optional)

BASIC TESTS (5 minutes):
□ Test 1: Turn on airplane mode → see banner and error
□ Test 2: Turn off airplane mode → see banner disappear, click retry
□ Test 3: Trigger timeout by blocking internet → retry after restore
□ Test 4: Validation error on empty task
□ Test 5: Navigate through screens while loading

ADVANCED TESTS (15 minutes):
□ Test 6: Render cold start (wait 15+ min, verify retry succeeds)
□ Test 7: Rapid submissions don't create duplicates
□ Test 8: Session expiration and re-login flow
□ Test 9: Slow network detection (if available)
□ Test 10: Multiple sequential errors and retries

REGRESSION TESTS:
□ All existing features still work (tasks, notes, grades)
□ Login/logout flow unaffected
□ Dashboard loads and displays stats
□ Profile page works normally
□ Authentication token properly managed
□ No sensitive data in logs

PERFORMANCE CHECKS:
□ App doesn't freeze during long requests
□ Loading indicators smooth
□ Transitions between states fluid
□ Memory usage stable during multiple retries
□ Battery impact minimal

PASSED: ___/42 tests
`;

/**
 * Troubleshooting Guide
 */
export const TROUBLESHOOTING = `
🔧 TROUBLESHOOTING GUIDE
========================

Problem: Banner doesn't show when offline
Solution:
  1. Verify @react-native-community/netinfo is installed
  2. Check that NetworkProvider wraps the app (_layout.tsx)
  3. Restart the app
  4. Try toggling airplane mode

Problem: Retry button doesn't work
Solution:
  1. Verify network connection is restored
  2. Check that useApiRequest hook is properly used
  3. Verify error.isRetryable is true
  4. Check API endpoint in api.ts matches Render URL

Problem: Error messages are showing raw API responses
Solution:
  1. Verify errorHandler.ts parseApiError is being used
  2. Check that services are calling parseApiError
  3. Verify user messages are being displayed, not raw errors

Problem: App freezes during loading
Solution:
  1. Check that requestInProgressRef prevents duplicate requests
  2. Verify component unmounts properly
  3. Check useEffect cleanup functions
  4. Monitor for state update warnings in console

Problem: Render server not waking up on retry
Solution:
  1. Verify timeout is set to 30 seconds in api.ts
  2. Check that retry delay increases with exponential backoff
  3. Try multiple retries (may take 1-2 minutes)
  4. Check Render dashboard for cold start indicators

Problem: Tests don't trigger certain error types
Solution:
  1. Use Fiddler or Charles Proxy to mock errors
  2. Use network emulation in browser DevTools
  3. Temporarily modify api.ts to inject errors for testing
  4. Use actual API endpoint issues to test 5xx errors
`;
