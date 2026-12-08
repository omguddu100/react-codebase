import React, { useState } from 'react';
import { AxiosError } from 'axios';
import { useAuthQueries } from '../services/authQueries'; // Adjust path as needed
import './auth.css';

export const Login: React.FC = () => {
  const [email, setEmail] = useState<string>('manish4@gmial.com');
  const [password, setPassword] = useState<string>('Manish@123');
  const [validationError, setValidationError] = useState<string>('');

  const { loginMutation } = useAuthQueries();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) {
      setValidationError('Please enter both email and password.');
      return;
    }

    setValidationError('');

    loginMutation.mutate(
      { email, password },
      {
        onSuccess: (response) => {
          console.log('Login successful!', response);
          // e.g., navigate('/dashboard');
        },
        onError: (err) => {
          console.error('Login failed:', err);
        },
      }
    );
  };

  // Extract error message from Axios response or fallback to standard Error
  const apiError = loginMutation.error as AxiosError<{ message?: string }> | null;
  const displayError =
    validationError ||
    apiError?.response?.data?.message ||
    apiError?.message;

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>Welcome Back</h2>
        <p className="login-subtitle">Please enter your details to sign in.</p>

        {displayError && <div className="error-message">{displayError}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              disabled={loginMutation.isPending}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="••••••••"
              value={password}
              disabled={loginMutation.isPending}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
            />
          </div>

          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" disabled={loginMutation.isPending} /> Remember me
            </label>
            <a href="#forgot" className="forgot-link">Forgot password?</a>
          </div>

          <button
            type="submit"
            className="login-btn"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="signup-text">
          Don't have an account? <a href="#signup">Sign up</a>
        </p>
      </div>
    </div>
  );
};
