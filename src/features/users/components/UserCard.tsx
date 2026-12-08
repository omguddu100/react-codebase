import React from 'react';
import type { User } from '../types/user.types';
import { useNavigate } from 'react-router-dom';

interface UserCardProps {
  user: User;
}

export const UserCard: React.FC<UserCardProps> = ({ user }) => {
  const navigate = useNavigate();

  return (
    <div style={{ border: '1px solid #ccc', padding: '16px', borderRadius: '8px', margin: '8px' }}
     onClick={() => navigate(`/user-details/${user.id}`)}
    >
      <h3>{user.name} (@{user.username})</h3>
      <p>✉️ {user.email}</p>
      <p>🏢 {user.company.name}</p>
      <p>📍 {user.address.city}</p>
    </div>
  );
};
