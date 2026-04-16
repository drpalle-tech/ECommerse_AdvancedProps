import { useState } from 'react'
import { ECommerceApp } from './components/ECommerceApp'
import { AllExamplesDemo } from './components/AllExamplesDemo'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState<'ecommerce' | 'examples'>('ecommerce')

  return (
    <div style={{ minHeight: '100vh', background: '#f5f7fa' }}>
      {/* Navigation */}
      <nav style={{
        background: 'white',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        padding: '15px 30px'
      }}>
        <div style={{ 
          maxWidth: '1400px', 
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{ margin: 0 }}>React Advanced Patterns</h2>
          <div style={{ display: 'flex', gap: '15px' }}>
            <button
              onClick={() => setCurrentView('ecommerce')}
              style={{
                padding: '10px 20px',
                background: currentView === 'ecommerce' ? '#667eea' : 'white',
                color: currentView === 'ecommerce' ? 'white' : '#333',
                border: '2px solid #667eea',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 'bold',
                transition: 'all 0.3s ease'
              }}
            >
              🛒 E-Commerce Demo
            </button>
            <button
              onClick={() => setCurrentView('examples')}
              style={{
                padding: '10px 20px',
                background: currentView === 'examples' ? '#667eea' : 'white',
                color: currentView === 'examples' ? 'white' : '#333',
                border: '2px solid #667eea',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 'bold',
                transition: 'all 0.3s ease'
              }}
            >
              📚 Individual Examples
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main>
        {currentView === 'ecommerce' ? <ECommerceApp /> : <AllExamplesDemo />}
      </main>

      {/* Info Banner */}
      <div style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        background: 'white',
        padding: '15px 20px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        maxWidth: '300px'
      }}>
        <h4 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>
          {currentView === 'ecommerce' ? '🛒 E-Commerce Demo' : '📚 Individual Examples'}
        </h4>
        <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>
          {currentView === 'ecommerce' 
            ? 'Complete app demonstrating all React patterns: props, hooks, forms, conditional rendering, and composition.'
            : 'Isolated examples for each React concept with detailed edge cases and explanations.'
          }
        </p>
      </div>
    </div>
  )
}

export default App
