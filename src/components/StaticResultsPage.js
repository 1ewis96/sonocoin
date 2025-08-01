import React from 'react';
import styled from 'styled-components';
import RevolutLogo from './RevolutLogo';

// Sample crypto data - same as in LandingPage
const sampleCryptoData = [
  { id: 1, icon: '₿', name: 'Bitcoin', symbol: 'BTC', price: '29,352.40' },
  { id: 2, icon: 'Ξ', name: 'Ethereum', symbol: 'ETH', price: '1,852.19' },
  { id: 3, icon: '◎', name: 'Solana', symbol: 'SOL', price: '43.87' },
  { id: 4, icon: 'Ł', name: 'Litecoin', symbol: 'LTC', price: '63.21' },
  { id: 5, icon: 'Ð', name: 'Dogecoin', symbol: 'DOGE', price: '0.0732' },
  { id: 6, icon: '₳', name: 'Cardano', symbol: 'ADA', price: '0.3812' },
  { id: 7, icon: '⚡', name: 'Polygon', symbol: 'MATIC', price: '0.6723' },
  { id: 8, icon: '⟠', name: 'Polkadot', symbol: 'DOT', price: '5.42' },
  { id: 9, icon: '✳️', name: 'Chainlink', symbol: 'LINK', price: '7.89' },
  { id: 10, icon: '🔷', name: 'Avalanche', symbol: 'AVAX', price: '12.45' },
  { id: 11, icon: '🔶', name: 'Binance Coin', symbol: 'BNB', price: '217.32' },
  { id: 12, icon: '💎', name: 'Shiba Inu', symbol: 'SHIB', price: '0.00000842' },
];

// Styled Components
const PageContainer = styled.div`
  min-height: 100vh;
  width: 100%;
  background-color: #f8f9fa;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const ContentContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  padding: 0 20px;
  margin: 0 auto;
  position: relative;
  z-index: 10;
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 20px 0;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #0066ff;
  background: none;
  border: none;
  text-decoration: none;
  font-weight: 500;
  font-size: 1rem;
  padding: 8px 12px;
  border-radius: 8px;
  transition: background-color 0.2s;
  cursor: pointer;
  
  &:hover {
    background-color: rgba(0, 102, 255, 0.1);
  }
`;

const MainContent = styled.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 20px 0 60px;
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 10px;
  text-align: left;
  width: 100%;
`;

const PageSubtitle = styled.h2`
  font-size: 1.2rem;
  font-weight: 400;
  color: #666;
  margin-bottom: 30px;
  text-align: left;
  width: 100%;
`;

const InfoSection = styled.div`
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  padding: 25px;
  margin-bottom: 30px;
  width: 100%;
`;

const InfoTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 15px;
`;

const InfoText = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: #444;
  margin-bottom: 15px;
`;

const ResultsTable = styled.div`
  width: 100%;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  margin-bottom: 30px;
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 60px 1fr 120px 120px;
  padding: 15px 20px;
  background-color: #f8f8f8;
  border-bottom: 1px solid #eee;
  font-weight: 600;
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 60px 1fr 120px 120px;
  padding: 15px 20px;
  border-bottom: 1px solid #eee;
  align-items: center;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #f9f9f9;
  }
  
  &:last-child {
    border-bottom: none;
  }
`;

const IconCol = styled.div`
  font-size: 1.5rem;
`;

const NameCol = styled.div``;

const CryptoName = styled.div`
  font-weight: 500;
`;

const CryptoSymbol = styled.div`
  font-size: 0.8rem;
  color: #666;
`;

const PriceCol = styled.div`
  font-weight: 600;
  text-align: right;
`;

const ActionButton = styled.button`
  background-color: #0066ff;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 8px 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #0052cc;
  }
`;

const ActionCol = styled.div`
  text-align: center;
`;

const FooterText = styled.p`
  font-size: 0.8rem;
  color: #888;
  text-align: center;
  max-width: 800px;
  margin: 30px auto 0;
  line-height: 1.5;
`;

const StaticResultsPage = ({ cryptoName = "Bitcoin", onBackClick }) => {
  // Filter results based on the crypto name
  const results = sampleCryptoData.filter(crypto => 
    crypto.name.toLowerCase().includes(cryptoName.toLowerCase()) || 
    crypto.symbol.toLowerCase().includes(cryptoName.toLowerCase())
  );

  return (
    <PageContainer>
      <ContentContainer>
        <Header>
          <RevolutLogo />
          <BackButton onClick={onBackClick}>
            ← Back to Search
          </BackButton>
        </Header>
        
        <MainContent>
          <PageTitle>Buy {cryptoName} in the United Kingdom</PageTitle>
          <PageSubtitle>Compare the best exchanges to buy {cryptoName} in the UK</PageSubtitle>
          
          <InfoSection>
            <InfoTitle>About {cryptoName}</InfoTitle>
            <InfoText>
              {cryptoName} is a popular cryptocurrency available for trading on multiple exchanges. 
              When buying {cryptoName}, it's important to compare rates across different platforms to get the best deal.
            </InfoText>
            <InfoText>
              Below you'll find a list of trusted exchanges where you can buy {cryptoName} in the United Kingdom.
              Each platform has been verified for security and ease of use.
            </InfoText>
          </InfoSection>
          
          <ResultsTable>
            <TableHeader>
              <div></div>
              <div>Exchange</div>
              <div style={{ textAlign: 'right' }}>Price</div>
              <div style={{ textAlign: 'center' }}>Action</div>
            </TableHeader>
            
            {results.length > 0 ? (
              results.map(result => (
                <TableRow key={result.id}>
                  <IconCol>{result.icon}</IconCol>
                  <NameCol>
                    <CryptoName>{result.name}</CryptoName>
                    <CryptoSymbol>{result.symbol}</CryptoSymbol>
                  </NameCol>
                  <PriceCol>${result.price}</PriceCol>
                  <ActionCol>
                    <ActionButton>Buy Now</ActionButton>
                  </ActionCol>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <div style={{ gridColumn: '1 / -1', padding: '20px', textAlign: 'center', color: '#666' }}>
                  No exchanges found for "{cryptoName}"
                </div>
              </TableRow>
            )}
          </ResultsTable>
          
          <FooterText>
            All data is provided "as is" without warranty. While we strive for accuracy, rates and information from third-party sites can change quickly. Always conduct your own research and verify all information directly with the exchange or broker before making a transaction. Trading cryptocurrency involves significant risk and may result in the loss of your capital.
          </FooterText>
        </MainContent>
      </ContentContainer>
    </PageContainer>
  );
};

export default StaticResultsPage;
