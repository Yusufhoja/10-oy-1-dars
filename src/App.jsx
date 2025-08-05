import React from 'react';

export default function ColorChanger() {
  const changeBodyColor = (color) => {
    document.body.style.backgroundColor = color;
  };

  return (
    <div style={{ padding: '20px' }}>
      <button 
        style={{ backgroundColor: 'red', color: 'white', marginRight: '10px', padding: '10px 20px' }} 
        onClick={() => changeBodyColor('red')}
      >
        Qizil
      </button>
      <button 
        style={{ backgroundColor: 'blue', color: 'white', marginRight: '10px', padding: '10px 20px' }} 
        onClick={() => changeBodyColor('blue')}
      >
        Ko‘k
      </button>
      <button 
        style={{ backgroundColor: 'green', color: 'white', padding: '10px 20px' }} 
        onClick={() => changeBodyColor('green')}
      >
        Yashil
      </button>
    </div>
  );
}
