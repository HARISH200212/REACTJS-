import React from 'react';
import './Profile.css';
import profileImg from '../assets/profile.png';
import { MdPhotoCamera } from 'react-icons/md';

const Profile = () => {
  return (
    <div className="profile-page">
      <div className="header">
        <h2 className="title">Account Settings</h2>
      </div>
      
      <div className="profile-content">
        <div className="user-info-section">
          <div className="avatar-wrapper">
            <img src={profileImg} alt="Marry Doe" className="avatar" />
            <div className="camera-icon">
              <MdPhotoCamera size={14} color="white" />
            </div>
          </div>
          <div className="details">
            <h3 className="name">Marry Doe</h3>
            <p className="email">Marry@Gmail.Com</p>
          </div>
        </div>

        <p className="description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>

        <div className="divider"></div>
        <div className="divider" style={{ marginTop: 'auto', borderStyle: 'dotted' }}></div>
      </div>
    </div>
  );
};

export default Profile;
