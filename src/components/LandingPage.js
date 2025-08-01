import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaBitcoin, FaEthereum, FaSearch } from 'react-icons/fa';
import { SiLitecoin, SiDogecoin, SiCardano, SiPolkadot, SiBitcoincash, SiXrp, SiChainlink, SiStellar, SiSolana } from 'react-icons/si';
import { FaRing } from 'react-icons/fa';
import CryptoIcon from './CryptoIcon';
import Navbar from './Navbar';
import StaticResultsPage from './StaticResultsPage';

const PageContainer = styled.div`
  width: 100vw;
  height: 100vh;
  background: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  position: relative;
  color: black;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
`;

const ContentContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  padding: 0 20px;
  margin: 0 auto;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const Header = styled.div`
  width: 100%;
  padding: 0;
  z-index: 100;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background-color: white;
`;

const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 600px;
  z-index: 10;
  text-align: center;
  background-color: white;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
`;

const MainTitle = styled.h1`
  font-size: 2.8rem;
  font-weight: 700;
  margin-bottom: 16px;
  color: #000;
  z-index: 10;
  text-transform: uppercase;
  letter-spacing: -0.5px;
`;

const Subtitle = styled.p`
  font-size: 1rem;
  color: #666;
  margin-bottom: 40px;
  max-width: 500px;
  line-height: 1.5;
  z-index: 10;
`;

const UKMessage = styled.div`
  font-size: 1.2rem;
  font-weight: bold;
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
`;

const InputGroup = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 500px;
  margin-top: 20px;
  margin-bottom: 10px;
  gap: 8px;
  z-index: 10;
`;

const CountryCode = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f3f3f3;
  padding: 12px;
  width: 44px;
  border-radius: 8px 0 0 8px;
  font-weight: 500;
  font-size: 16px;
  height: 48px;
`;

const SearchContainer = styled.div`
  position: relative;
  flex: 1;
  z-index: 20;
  display: flex;
`;

const SuggestionsDropdown = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  max-height: 200px;
  overflow-y: auto;
  margin-top: 4px;
  z-index: 30;
`;

const SuggestionItem = styled.div`
  display: flex;
  align-items: center;
  padding: 10px 15px;
  cursor: pointer;
  border-bottom: 1px solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    background-color: #f5f5f5;
  }
`;

const SuggestionIcon = styled.div`
  margin-right: 10px;
  display: flex;
  align-items: center;
`;

const SuggestionText = styled.div`
  display: flex;
  flex-direction: column;
`;

const SuggestionName = styled.div`
  font-weight: 500;
`;

const SuggestionSymbol = styled.div`
  font-size: 0.8rem;
  color: #666;
`;

const LoadingSpinner = styled.div`
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 1s ease-in-out infinite;
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

const ResultsContainer = styled.div`
  width: 100%;
  max-width: 500px;
  margin-top: 20px;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  z-index: 20;
`;

const ResultsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 15px 20px;
  background-color: #f8f8f8;
  border-bottom: 1px solid #eee;
`;

const ResultsTitle = styled.div`
  font-weight: 600;
  font-size: 1.1rem;
`;

const ResultsCount = styled.div`
  color: #666;
  font-size: 0.9rem;
`;

const ResultsTable = styled.div`
  width: 100%;
`;

const ResultsRow = styled.div`
  display: flex;
  align-items: center;
  padding: 15px 20px;
  border-bottom: 1px solid #eee;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    background-color: #f9f9f9;
  }
`;

const ResultsIconCol = styled.div`
  width: 40px;
  margin-right: 15px;
  display: flex;
  align-items: center;
`;

const ResultsNameCol = styled.div`
  flex: 1;
`;

const ResultsSymbol = styled.div`
  font-size: 0.8rem;
  color: #666;
  margin-top: 2px;
`;

const ResultsPriceCol = styled.div`
  font-weight: 600;
  text-align: right;
  color: #333;
`;

const ResultsAction = styled.button`
  background-color: #0066ff;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  margin-left: 15px;
  font-weight: 500;
  cursor: pointer;
  
  &:hover {
    background-color: #0052cc;
  }
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 0;
  font-size: 16px;
  outline: none;
  transition: border-color 0.2s;
  height: 48px;
  
  &:focus {
    border-color: #f3f3f3;
  }
  
  &::placeholder {
    color: #aaa;
  }
`;

const SubmitButton = styled.button`
  background-color: #f3f3f3;
  color: #555;
  border: none;
  border-radius: 0 8px 8px 0;
  padding: 12px 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 48px;
  
  &:hover {
    background-color: #e5e5e5;
  }
`;

const FooterText = styled.div`
  font-size: 0.7rem;
  text-align: center;
  max-width: 500px;
  color: #777;
  margin-top: 30px;
  line-height: 1.4;
`;

const UKFlag = styled.div`
  font-size: 1.2rem;
  margin-right: 8px;
`;

const sampleCryptoData = [
  { id: 1, name: 'Bitcoin', symbol: 'BTC', price: '45,123.45', icon: <FaBitcoin size={30} color="#f7931a" /> },
  { id: 2, name: 'Ethereum', symbol: 'ETH', price: '3,240.12', icon: <FaEthereum size={30} color="#627eea" /> },
  { id: 3, name: 'Litecoin', symbol: 'LTC', price: '182.75', icon: <SiLitecoin size={30} color="#345d9d" /> },
  { id: 4, name: 'Bitcoin Cash', symbol: 'BCH', price: '587.34', icon: <SiBitcoincash size={30} color="#8dc351" /> },
  { id: 5, name: 'Dogecoin', symbol: 'DOGE', price: '0.2534', icon: <SiDogecoin size={30} color="#c2a633" /> },
  { id: 6, name: 'Ripple', symbol: 'XRP', price: '0.7823', icon: <SiXrp size={30} color="#23292f" /> },
  { id: 7, name: 'Cardano', symbol: 'ADA', price: '1.2345', icon: <SiCardano size={30} color="#0033ad" /> },
  { id: 8, name: 'Polkadot', symbol: 'DOT', price: '28.45', icon: <SiPolkadot size={30} color="#e6007a" /> },
  { id: 9, name: 'Chainlink', symbol: 'LINK', price: '24.87', icon: <SiChainlink size={30} color="#2a5ada" /> },
  { id: 10, name: 'Stellar', symbol: 'XLM', price: '0.3421', icon: <SiStellar size={30} color="#7d00ff" /> },
  { id: 11, name: 'Solana', symbol: 'SOL', price: '143.28', icon: <SiSolana size={30} color="#00FFA3" /> },
  { id: 12, name: 'Uniswap', symbol: 'UNI', price: '21.56', icon: <FaRing size={30} color="#ff007a" /> },
];

const LandingPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [showStaticResults, setShowStaticResults] = useState(false);
  const [resultCrypto, setResultCrypto] = useState('');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const searchRef = useRef(null);

  // Generate random positions and velocities for crypto icons (DVD logo style)
  const generateRandomPositions = () => {
    return sampleCryptoData.map(crypto => {
      // Random position within viewport
      const x = (Math.random() * window.innerWidth * 0.8) - (window.innerWidth * 0.4);
      const y = (Math.random() * window.innerHeight * 0.8) - (window.innerHeight * 0.4);
      
      // Random velocity with slower speed
      const speed = 0.8 + Math.random() * 0.7; // Base speed between 0.8-1.5
      const angle = Math.random() * Math.PI * 2; // Random direction
      
      return {
        ...crypto,
        position: { x, y },
        velocity: {
          x: Math.cos(angle) * speed,
          y: Math.sin(angle) * speed
        },
        size: 50 + Math.random() * 30 // Random size for variety
      };
    });
  };

  const [cryptos, setCryptos] = useState(generateRandomPositions());

  // Update mouse position
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Effect for crypto icons moving like DVD logo
  useEffect(() => {
    const animationFrame = { current: null };
    
    const updatePositions = () => {
      setCryptos(prevCryptos => 
        prevCryptos.map(crypto => {
          // Get current position and velocity
          const { x, y } = crypto.position;
          const { x: vx, y: vy } = crypto.velocity;
          
          // Calculate new position based on velocity
          let newX = x + vx;
          let newY = y + vy;
          let newVx = vx;
          let newVy = vy;
          
          // Get viewport dimensions
          const viewportWidth = window.innerWidth;
          const viewportHeight = window.innerHeight;
          const iconSize = crypto.size || 70; // Default size if not set
          
          // DVD logo style boundary checking - bounce off edges
          const horizontalBound = viewportWidth / 2 - iconSize;
          const verticalBound = viewportHeight / 2 - iconSize;
          
          // Check horizontal bounds
          if (Math.abs(newX) > horizontalBound) {
            newVx = -newVx; // Reverse direction
            newX = newX > 0 ? horizontalBound : -horizontalBound;
          }
          
          // Check vertical bounds
          if (Math.abs(newY) > verticalBound) {
            newVy = -newVy; // Reverse direction
            newY = newY > 0 ? verticalBound : -verticalBound;
          }
          
          return {
            ...crypto,
            position: { x: newX, y: newY },
            velocity: { x: newVx, y: newVy }
          };
        })
      );
      
      animationFrame.current = requestAnimationFrame(updatePositions);
    };
    
    // Start the animation
    animationFrame.current = requestAnimationFrame(updatePositions);
    
    // Cleanup
    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, []);

  // Handle back button click from results page
  const handleBackToSearch = () => {
    setShowStaticResults(false);
    setSearchTerm('');
  };

  // If showing static results page, render that instead
  if (showStaticResults) {
    return <StaticResultsPage cryptoName={resultCrypto} onBackClick={handleBackToSearch} />;
  }

  return (
    <>
      <Header>
        <Navbar />
      </Header>
      <PageContainer ref={containerRef}>
        {cryptos.map((crypto) => (
          <CryptoIcon
            key={crypto.id}
            icon={crypto.icon}
            name={crypto.name}
            symbol={crypto.symbol}
            price={crypto.price}
            initialPosition={crypto.position}
            size={crypto.size}
          />
        ))}
        
        <ContentContainer>
        
        {isLoading ? (
          // Full-page loading screen
          <MainContent>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
              <LoadingSpinner style={{ width: '60px', height: '60px', borderWidth: '4px', margin: '0 auto' }} />
              <div style={{ fontSize: '1.8rem', fontWeight: '600', marginTop: '30px' }}>Finding Best Matches</div>
              <div style={{ fontSize: '1.1rem', color: '#666', marginTop: '10px' }}>Searching for "{searchTerm}" across exchanges</div>
              <div style={{ fontSize: '0.9rem', color: '#999', marginTop: '20px' }}>This may take a few moments...</div>
            </div>
          </MainContent>
        ) : (

          // Default search page
          <MainContent>
            <MainTitle>The Smartest Way to Buy Crypto</MainTitle>
            
            <Subtitle>
              Instantly find and compare trusted exchanges and brokers available right here in the United Kingdom.
            </Subtitle>
            
            <UKMessage>
              <UKFlag>🇬🇧</UKFlag>
              Showing partners for the United Kingdom
            </UKMessage>
            
            <InputGroup>
              <CountryCode>🇬🇧</CountryCode>
              <SearchContainer>
                <SearchInput
                  ref={searchRef}
                  type="text"
                  placeholder="Enter crypto token (e.g., BTC, ETH)"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    // Filter suggestions based on input
                    if (e.target.value.trim() !== '') {
                      const filtered = sampleCryptoData.filter(crypto => 
                        crypto.name.toLowerCase().includes(e.target.value.toLowerCase()) || 
                        crypto.symbol.toLowerCase().includes(e.target.value.toLowerCase())
                      );
                      setSuggestions(filtered);
                      setShowSuggestions(filtered.length > 0);
                    } else {
                      setSuggestions([]);
                      setShowSuggestions(false);
                    }
                  }}
                  onFocus={() => {
                    if (searchTerm.trim() !== '' && suggestions.length > 0) {
                      setShowSuggestions(true);
                    }
                  }}
                  onBlur={() => {
                    // Delay hiding suggestions to allow for clicks
                    setTimeout(() => setShowSuggestions(false), 200);
                  }}
                />
                {showSuggestions && (
                  <SuggestionsDropdown>
                    {suggestions.map(crypto => (
                      <SuggestionItem 
                        key={crypto.id}
                        onClick={() => {
                          setSearchTerm(crypto.name);
                          setSuggestions([]);
                          setShowSuggestions(false);
                        }}
                      >
                        <SuggestionIcon>{crypto.icon}</SuggestionIcon>
                        <SuggestionText>
                          <SuggestionName>{crypto.name}</SuggestionName>
                          <SuggestionSymbol>{crypto.symbol} • ${crypto.price}</SuggestionSymbol>
                        </SuggestionText>
                      </SuggestionItem>
                    ))}
                  </SuggestionsDropdown>
                )}
              </SearchContainer>
              <SubmitButton onClick={() => {
                if (searchTerm.trim() !== '') {
                  setShowSuggestions(false);
                  setIsLoading(true);
                  
                  // Simulate API call delay
                  setTimeout(() => {
                    // Filter results based on search term
                    const results = sampleCryptoData.filter(crypto => 
                      crypto.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                      crypto.symbol.toLowerCase().includes(searchTerm.toLowerCase())
                    );
                    
                    setSearchResults(results);
                    
                    // Format the crypto name for display
                    const formattedName = searchTerm.trim();
                    setResultCrypto(formattedName);
                    
                    // Show results page after a short delay
                    setTimeout(() => {
                      setIsLoading(false);
                      setShowStaticResults(true);
                    }, 500);
                  }, 1500); // 1.5 second delay for loading effect
                }
              }}>
                {isLoading ? <LoadingSpinner /> : <FaSearch />}
              </SubmitButton>
            </InputGroup>
            
            <FooterText>
            All data is provided "as is" without warranty. While we strive for accuracy, rates and information from third-party sites can change quickly. Always conduct your own research and verify all information directly with the exchange or broker before making a transaction. Trading cryptocurrency involves significant risk and may result in the loss of your capital.</FooterText>
          </MainContent>
        )}
      </ContentContainer>
    </PageContainer>
    </>
  );
};

export default LandingPage;
