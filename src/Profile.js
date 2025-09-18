import React from "react";
const user = {
    name: 'Sima',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBghuoWYlYLyZCn0314oeVdfM8zRlt7f59pw&s',
    imageSize: 300,
  };
  
  export default function Profile() {
    return (
      <>
        <h1>{user.name}</h1>
        <img
          className="avatar"
          src={user.imageUrl}
          alt={'Photo of ' + user.name}
          style={{
            borderRadius: `1500px`,
            width: user.imageSize,
            height: user.imageSize
        
          }}
        />
      </>
    );
  }