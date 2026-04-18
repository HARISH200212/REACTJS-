import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="page" style={{ paddingTop: '40px', paddingBottom: '20px' }}>
      <h1 style={{ fontSize: '28px', marginBottom: '30px', maxWidth: '200px' }}>
        Create your PopX account
      </h1>
      
      <form onSubmit={handleSignup} style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <Input label="Full Name" name="fullName" placeholder="Marry Doe" value={formData.fullName} onChange={handleChange} required />
          <Input label="Phone number" name="phone" placeholder="Marry Doe" value={formData.phone} onChange={handleChange} required />
          <Input label="Email address" name="email" type="email" placeholder="Marry Doe" value={formData.email} onChange={handleChange} required />
          <Input label="Password" name="password" type="password" placeholder="Marry Doe" value={formData.password} onChange={handleChange} required />
          <Input label="Company name" name="company" placeholder="Marry Doe" value={formData.company} onChange={handleChange} />
        </div>

        <div style={{ marginTop: '10px', marginBottom: '30px' }}>
          <p className="small medium" style={{ marginBottom: '10px' }}>
            Are you an Agency?<span className="required">*</span>
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input
                type="radio"
                name="isAgency"
                value="yes"
                checked={formData.isAgency === 'yes'}
                onChange={handleChange}
                style={{ accentColor: 'var(--primary)', width: '18px', height: '18px' }}
              />
              <span className="small">Yes</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input
                type="radio"
                name="isAgency"
                value="no"
                checked={formData.isAgency === 'no'}
                onChange={handleChange}
                style={{ accentColor: 'var(--primary)', width: '18px', height: '18px' }}
              />
              <span className="small">No</span>
            </label>
          </div>
        </div>

        <div style={{ marginTop: 'auto' }}>
          <Button type="submit">Create Account</Button>
        </div>
      </form>
    </div>
  );
};

export default Signup;
