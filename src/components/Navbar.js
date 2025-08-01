import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { FaChevronDown } from 'react-icons/fa';
import RevolutLogo from './RevolutLogo';

const NavbarContainer = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1200px;
  padding: 20px 0;
  margin: 0 auto;
`;

const NavbarWrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 0 20px;
`;

const CountryDropdown = styled.div`
  position: relative;
  cursor: pointer;
`;

const DropdownButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: none;
  font-size: 0.9rem;
  color: #333;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 8px;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
  }
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  width: 220px;
  z-index: 100;
  overflow: hidden;
  margin-top: 8px;
`;

const DropdownItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #f5f5f5;
  }
  
  &.active {
    background-color: #f0f7ff;
    font-weight: 500;
  }
`;

const Flag = styled.span`
  font-size: 1.1rem;
  margin-right: 4px;
`;

const countries = [
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'EU', name: 'European Union', flag: '🇪🇺' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵' },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬' },
  { code: 'CH', name: 'Switzerland', flag: '🇨🇭' },
];

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const dropdownRef = useRef(null);
  
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setShowDropdown(false);
  };
  
  return (
    <NavbarWrapper>
      <NavbarContainer>
        <RevolutLogo />
        
        <CountryDropdown ref={dropdownRef}>
          <DropdownButton onClick={() => setShowDropdown(!showDropdown)}>
            <Flag>{selectedCountry.flag}</Flag>
            {selectedCountry.name}
            <FaChevronDown size={10} />
          </DropdownButton>
          
          {showDropdown && (
            <DropdownMenu>
              {countries.map((country) => (
                <DropdownItem 
                  key={country.code}
                  className={country.code === selectedCountry.code ? 'active' : ''}
                  onClick={() => handleCountrySelect(country)}
                >
                  <Flag>{country.flag}</Flag> {country.name}
                </DropdownItem>
              ))}
            </DropdownMenu>
          )}
        </CountryDropdown>
      </NavbarContainer>
    </NavbarWrapper>
  );
};

export default Navbar;
