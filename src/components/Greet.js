import React from 'react';

function Greet({ name, message, color, image }) {
  return (
    <div
      style={{
        border: `2px solid ${color}`,
        padding: '10px',
        margin: '10px',
        width: '200px',
        textAlign: 'center',
        borderRadius: '10px'
      }}
    >
      {image && (
        <img
          src={image}
          alt={name}
          width="100"
          height="100"
          style={{ borderRadius: '20%' }}
        />
      )}
      <h3>{name}</h3>
      <p><i>{message}</i></p>
    </div>
  );
}

export default Greet;
