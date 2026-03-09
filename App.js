import React, { useState } from 'react';
import FreshLocalLanding from './FreshLocalLanding';
import FarmersMarketApp from './FarmersMarketApp';

export default function App() {
  const [currentView, setCurrentView] = useState('landing'); // 'landing' or 'app'

  return (
    <div>
      {currentView === 'landing' ? (
        <div>
          <FreshLocalLanding setCurrentView={setCurrentView} />
        </div>
      ) : (
        <div>
          <button
            onClick={() => setCurrentView('landing')}
            style={{
              position: 'fixed',
              bottom: 20,
              right: 20,
              zIndex: 50,
              padding: '10px 20px',
              backgroundColor: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
          >
            ← Back to Landing Page
          </button>
          <FarmersMarketApp />
        </div>
      )}
    </div>
  );
}
