import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate login
    navigate('/profile');
  };

  const isFormValid = formData.email && formData.password;

  return (
    <div className="page" style={{ paddingTop: '40px' }}>
      <h1 style={{ fontSize: '28px', marginBottom: '10px' }}>Signin to your PopX account</h1>
      <p className="secondary-text" style={{ fontSize: '18px', marginBottom: '40px' }}>
        Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
      </p>
      
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        <Input
          label="Email Address"
          name="email"
          type="email"
          placeholder="Enter email address"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="Enter password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        
        <Button 
          type="submit" 
          variant={isFormValid ? 'primary' : 'disabled'}
          className={!isFormValid ? 'btn-disabled' : ''}
          style={{ marginTop: '10px' }}
        >
          Login
        </Button>
      </form>
    </div>
  );
};

export default Login;
