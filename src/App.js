import logo from './logo.svg';
import './App.css';
import React, { useState } from 'react';
import ChildComponent from './ChildComponent';

function App() {
  const [count, setCount] = useState(0);
  const [userName, setUserName] = useState("Lê Chí Hiển");

  const handleIncrement = () => {
    setCount(prevCount => prevCount + 1);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Component Cha</h1>
      <p>Số đếm hiện tại trong component cha: <strong>{count}</strong></p>
      <p>Tên người dùng trong component cha: <strong>{userName}</strong></p>
      <button onClick={handleIncrement}>Tăng số đếm</button>
      <hr />
      <ChildComponent count={count} userName={userName} />
    </div>
  );
}

export default App;
