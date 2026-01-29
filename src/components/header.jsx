import React from 'react';
import { getDominantColor } from '../utils/colorUtils';

import Character1 from '../assets/images/characters/1.png';
import Character2 from '../assets/images/characters/2.png';
import Character3 from '../assets/images/characters/3.png';
import Character4 from '../assets/images/characters/4.png';
import Character5 from '../assets/images/characters/5.png';
import Character6 from '../assets/images/characters/6.png';
import Character7 from '../assets/images/characters/7.png';
import Character8 from '../assets/images/characters/8.png';
import Character9 from '../assets/images/characters/9.png';
import Character10 from '../assets/images/characters/10.png';

function Header({ onCharacterClick }) {
  const images = [
    Character1,
    Character2,
    Character3,
    Character4,
    Character5,
    Character6,
    Character7,
    Character8,
    Character9,
    Character10,
  ];

  return (
    <div className="Header">
      <div className="Header-Top">
        <h1>
          <span>Choose</span> <span>Character</span>
        </h1>
      </div>

      <div className="Header-Sub">
        <div className="images-track" style={{ display: 'flex', gap: '16px' }}>
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Character ${index + 1}`}
              style={{ cursor: 'pointer' }}
              onClick={async () => {
                if (!onCharacterClick) return;
                try {
                  const color = await getDominantColor(img);
                  onCharacterClick(color);
                } catch (err) {
                  console.error(err);
                }
              }}
            />
          ))}
        </div>
      </div>

      <div className="Header-Foot">
        {/* UI ONLY — NO FUNCTIONALITY */}
        <div className="UUla-Btns">
          <span className="Prev-Btn">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path
                d="M5.79891 24H41.7989"
                stroke="white"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17.7988 36L5.79883 24L17.7988 12"
                stroke="white"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <span className="Next-Btn">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path
                d="M41.9999 24H5.99992"
                stroke="white"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M30 12L42 24L30 36"
                stroke="white"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>

        <div className="UUla-DLS">
          <h2>Avengers</h2>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Header;
