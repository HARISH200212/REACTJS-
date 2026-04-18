import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="page" style={{ justifyContent: 'flex-end', paddingBottom: '40px' }}>
      <div style={{ marginBottom: 'auto', marginTop: 'auto' }}>
        {/* Top spacer or image could go here if design had one */}
      </div>
      
      <div style={{ padding: '0 10px' }}>
        <h1 style={{ fontSize: '28px', marginBottom: '10px' }}>Welcome to PopX</h1>
        <p className="secondary-text" style={{ fontSize: '18px', marginBottom: '30px' }}>
          Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
        </p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <Button onClick={() => navigate('/signup')}>
            Create Account
          </Button>
          <Button variant="secondary" onClick={() => navigate('/login')}>
            Already Registered? Login
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
