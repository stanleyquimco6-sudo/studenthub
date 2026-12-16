/**
 * Network Connectivity Test Utility
 * Diagnose connectivity issues with the backend
 */

import axios from 'axios';
import { API_BASE_URL } from './api';

export async function testBackendConnectivity(): Promise<{
  reachable: boolean;
  statusCode?: number;
  error?: string;
  responseTime?: number;
  details?: string;
}> {
  try {
    console.log('🌐 Testing backend connectivity to:', API_BASE_URL);
    
    const startTime = Date.now();
    
    // Test basic connectivity with OPTIONS request (no authentication required)
    const response = await axios.options(`${API_BASE_URL}/auth/register`, {
      timeout: 5000,
      validateStatus: () => true, // Accept any status code
    });
    
    const responseTime = Date.now() - startTime;
    
    console.log('✅ Backend reachable');
    console.log('   Status:', response.status);
    console.log('   Response time:', responseTime, 'ms');
    console.log('   Headers:', JSON.stringify(response.headers, null, 2));
    
    return {
      reachable: true,
      statusCode: response.status,
      responseTime,
      details: `Connected to ${API_BASE_URL}`,
    };
  } catch (error: any) {
    console.error('❌ Backend unreachable');
    console.error('   Error code:', error.code);
    console.error('   Error message:', error.message);
    
    if (error.code === 'ENOTFOUND') {
      return {
        reachable: false,
        error: `DNS lookup failed: Cannot resolve ${API_BASE_URL}`,
        details: 'The backend IP or hostname could not be found',
      };
    }
    
    if (error.code === 'ECONNREFUSED') {
      return {
        reachable: false,
        error: `Connection refused at ${API_BASE_URL}`,
        details: 'Backend may not be running',
      };
    }
    
    if (error.code === 'ETIMEDOUT') {
      return {
        reachable: false,
        error: `Connection timeout to ${API_BASE_URL}`,
        details: 'Backend took too long to respond',
      };
    }
    
    if (error.code === 'ENETUNREACH' || error.code === 'EHOSTUNREACH') {
      return {
        reachable: false,
        error: `Network unreachable: ${error.code}`,
        details: 'The network or host is unreachable. This may happen in an emulator if the host IP is not accessible.',
      };
    }
    
    return {
      reachable: false,
      error: error.message || 'Unknown network error',
      details: `Error code: ${error.code}`,
    };
  }
}

export async function testAuthEndpoint(): Promise<{
  accessible: boolean;
  statusCode?: number;
  error?: string;
  corsIssue?: boolean;
  details?: string;
}> {
  try {
    console.log('🔐 Testing /auth/register endpoint');
    
    // Send a test request to see if endpoint is accessible
    const response = await axios.post(`${API_BASE_URL}/auth/register`, 
      {
        name: 'Test User',
        email: `test-${Date.now()}@example.com`,
        password: 'Password123!',
        password_confirmation: 'Password123!',
      },
      {
        timeout: 5000,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        validateStatus: () => true, // Accept any status code
      }
    );
    
    console.log('✅ Endpoint accessible');
    console.log('   Status:', response.status);
    console.log('   Response:', JSON.stringify(response.data, null, 2));
    
    return {
      accessible: true,
      statusCode: response.status,
      details: `Received status ${response.status} from endpoint`,
    };
  } catch (error: any) {
    console.error('❌ Endpoint test failed');
    console.error('   Error:', error.message);
    console.error('   Code:', error.code);
    
    // Check for CORS issues
    if (error.message.includes('CORS') || 
        error.message.includes('cross-origin') ||
        error.code === 'ENOTFOUND') {
      console.error('❌ CORS or network issue detected');
      return {
        accessible: false,
        error: error.message,
        corsIssue: true,
        details: 'Request was blocked by CORS or network restriction',
      };
    }
    
    if (error.response) {
      console.log('Response received:', error.response.status);
      return {
        accessible: true, // Endpoint exists
        statusCode: error.response.status,
        error: error.message,
        details: `Got status ${error.response.status} - check response body for details`,
      };
    }
    
    return {
      accessible: false,
      error: error.message,
      details: `Error code: ${error.code}`,
    };
  }
}

export async function diagnoseConnection(): Promise<string> {
  console.log('🔍 Starting connection diagnostic...');
  
  const basicTest = await testBackendConnectivity();
  
  if (!basicTest.reachable) {
    return `❌ Cannot reach backend at ${API_BASE_URL}\n${basicTest.error}\n\nTroubleshooting:\n- Check that Laravel backend is running\n- Verify API_BASE_URL is correct\n- If in emulator: use 10.0.2.2:8000 for Android or use ngrok tunnel\n- Check firewall settings`;
  }
  
  const endpointTest = await testAuthEndpoint();
  
  if (!endpointTest.accessible && endpointTest.corsIssue) {
    return `⚠️ CORS or network issue detected\n${endpointTest.error}\n\nTroubleshooting:\n- Check CORS configuration in backend\n- Verify correct backend IP is set`;
  }
  
  if (endpointTest.accessible) {
    return `✅ Connection successful\nBackend is reachable and responding\nStatus: ${endpointTest.statusCode}`;
  }
  
  return `⚠️ Connection established but endpoint issue detected\n${endpointTest.error}`;
}
