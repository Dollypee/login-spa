import type { LoginCredentials, LoginResponse } from '../types/auth.types';

// Simulates API call - replace with real endpoint
export const mockLoginAPI = async (
  credentials: LoginCredentials
): Promise<LoginResponse> => {
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));

  const { email, password } = credentials;

  // Test credentials
  if (email === 'demo@example.com' && password === 'password123') {
    return {
      success: true,
      token: 'mock-jwt-token-' + Date.now(),
      user: {
        id: '1',
        email: email,
        name: 'Demo User'
      }
    };
  }

  // Simulate different error types
  if (email === 'server-error@test.com') {
    throw new Error('Service temporarily unavailable');
  }

  return {
    success: false,
    message: 'Invalid email or password'
  };
};

export const validateEmail = (email: string): string | undefined => {
  if (!email.trim()) {
    return 'Email is required';
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }
  
  return undefined;
};

export const validatePassword = (password: string): string | undefined => {
  if (!password) {
    return 'Password is required';
  }
  
  if (password.length < 8) {
    return 'Password must be at least 8 characters';
  }
  
  return undefined;
};