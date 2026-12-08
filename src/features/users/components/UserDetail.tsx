import React from 'react';

import { useParams } from 'react-router-dom';
import { useUserDetails } from '../hooks/useUserDetails';



export const UserDetail: React.FC =() => {
   // const { id } = useParams();
    const { id } = useParams<{ id: string }>();
     const { user, loading, error } = useUserDetails(id);

    console.log('User ID from params:', id);
    
  return (
    <div>
      <h2>User Details Page</h2>
      {loading && <p>Loading user details...</p>}
      {error && <p>Error loading user details: {error}</p>}
      {user && (
        <div>
          <p>User ID: {user.id}</p>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
          <hr />
          <h3>Address</h3>
          <p>Street: {user.address.street}</p>
          <p>Suite: {user.address.suite}</p>
          <p>City: {user.address.city}</p>
          <p>Zipcode: {user.address.zipcode}</p>
          <hr />
          <h3>Company</h3>
          <p>Name: {user.company.name}</p>
          <p>Catch Phrase: {user.company.catchPhrase}</p>
          <p>BS: {user.company.bs}</p>
          <p>Website: <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer">{user.website}</a></p>
        </div>
        
      )}
    </div>
  );
};