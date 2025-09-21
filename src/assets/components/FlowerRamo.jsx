import React, { useState } from 'react';
import './FlowerRamo.css';

const emojis = ['🌼', '🌻', '💛', '🌞', '🍯'];

export default function FlowerRamo() {
  const [flowers, setFlowers] = useState([]);

  const addFlower = () => {
    const next = emojis[flowers.length % emojis.length];
    setFlowers([...flowers, next]);
  };

  return (
    <div className="ramo-container">
      <h2>Tu ramo amarillo 💛</h2>
      <div className="ramo">
        {flowers.map((f, i) => (
          <span key={i} className="flor">{f}</span>
        ))}
      </div>
      <button onClick={addFlower}>Agregar flor</button>
    </div>
  );
}