import React from 'react'
import './UserProfileCard.css'
import profilePic from '../assests/sidd.jpg'

const UserProfileCard = () => {
  return (
    <div className='user-profile-card'>
        <div className="gradient"></div>
        <div className="profile-down">
            <img src={profilePic} alt="" />
            <div className="profile-title">Siddharth Bellundagi-React Developer</div>
            <div className="profile-description">Currently Divided into the world of coding <br />SE-DYPCOEI</div>
            <div className="profile-button"><a href="mailtosiddharthbellundagi2005@gmail.com">Contact Me</a></div>
        </div>
      
    </div>
  )
}

export default UserProfileCard
