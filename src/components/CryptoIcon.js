import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';

const IconContainer = styled(motion.div)`
  position: absolute;
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  background-color: rgba(240, 240, 240, 0.9);
  padding: 12px 16px;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  user-select: none;
  will-change: transform; /* Optimize for animations */
  width: fit-content;
  
  &:hover {
    background-color: rgba(230, 230, 230, 1);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
    z-index: 100;
  }
`;

const IconSymbol = styled.div`
  font-weight: bold;
  font-size: 1.2rem;
  color: #333;
  margin-bottom: 2px;
`;

const IconName = styled.div`
  font-size: 0.8rem;
  color: #555;
`;

const IconPrice = styled.div`
  font-size: 0.9rem;
  color: #4caf50;
  margin-top: 2px;
`;

const CryptoIcon = ({ icon, name, symbol, price, initialPosition, size = 30 }) => {
  const iconRef = useRef(null);

  return (
    <IconContainer
      ref={iconRef}
      drag
      dragConstraints={{ left: -window.innerWidth/2, right: window.innerWidth/2, top: -window.innerHeight/2, bottom: window.innerHeight/2 }}
      style={{ width: 'fit-content' }}
      initial={{ x: initialPosition.x, y: initialPosition.y, opacity: 0 }}
      animate={{ 
        opacity: 1,
        x: initialPosition.x,
        y: initialPosition.y,
        transition: { duration: 0.5 }
      }}
      whileHover={{ scale: 1.2, zIndex: 100, transition: { type: 'spring', stiffness: 300 } }}
      whileTap={{ scale: 0.95 }}
    >
      <div style={{ marginRight: '12px', display: 'flex', alignItems: 'center', fontSize: `${size/30}rem` }}>{icon}</div>
      <div>
        <IconSymbol>{symbol}</IconSymbol>
        <IconName>{name}</IconName>
        <IconPrice>${price}</IconPrice>
      </div>
    </IconContainer>
  );
};

export default CryptoIcon;
