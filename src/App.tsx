import { useState } from 'react';
import { Button } from './components/Button';
import { TextField } from './components/TextField';
import { Chip } from './components/Chip';
import './App.css';

function App() {
  const [inputValue, setInputValue] = useState('');

  return (
    <div className="page">
      <header className="header">
        <h1 className="header-title">DS LMS</h1>
        <p className="header-subtitle">Design System · Component Library</p>
      </header>

      <main className="content">
        {/* Colors */}
        <section className="section">
          <h2 className="section-title">Colors</h2>
          <div className="color-grid">
            {[
              { name: 'grey/white', hex: '#FFFFFF' },
              { name: 'grey/10', hex: '#EFF1F5' },
              { name: 'grey/20', hex: '#E1E5EB' },
              { name: 'grey/30', hex: '#CFD4DC' },
              { name: 'grey/40', hex: '#B4BBC6' },
              { name: 'grey/60', hex: '#6C737D' },
              { name: 'grey/90', hex: '#2A2E33' },
              { name: 'grey/100', hex: '#222429' },
              { name: 'accent/20', hex: '#BBDEFB' },
              { name: 'accent/80', hex: '#1976D2' },
              { name: 'accent/90', hex: '#1565C0' },
              { name: 'success', hex: '#4CAF50' },
              { name: 'error', hex: '#D32F2F' },
            ].map((c) => (
              <div key={c.name} className="color-swatch">
                <div
                  className="color-box"
                  style={{ backgroundColor: c.hex, border: c.hex === '#FFFFFF' ? '1px solid #E1E5EB' : undefined }}
                />
                <span className="color-name">{c.name}</span>
                <span className="color-hex">{c.hex}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section className="section">
          <h2 className="section-title">Typography</h2>
          <div className="type-list">
            <div className="type-row">
              <span className="type-label">Header Desktop / 32·600</span>
              <span style={{ fontSize: 32, fontWeight: 600, lineHeight: '40px', letterSpacing: '-0.02em' }}>The quick brown fox</span>
            </div>
            <div className="type-row">
              <span className="type-label">Subheader Desktop / 24·600</span>
              <span style={{ fontSize: 24, fontWeight: 600, lineHeight: '32px', letterSpacing: '-0.02em' }}>The quick brown fox</span>
            </div>
            <div className="type-row">
              <span className="type-label">Bodyheader / 18·600</span>
              <span style={{ fontSize: 18, fontWeight: 600, lineHeight: '24px' }}>The quick brown fox</span>
            </div>
            <div className="type-row">
              <span className="type-label">Body-Subheader / 16·600</span>
              <span style={{ fontSize: 16, fontWeight: 600, lineHeight: '24px' }}>The quick brown fox</span>
            </div>
            <div className="type-row">
              <span className="type-label">Body/Text / 14·500</span>
              <span style={{ fontSize: 14, fontWeight: 500, lineHeight: '20px' }}>The quick brown fox jumps over the lazy dog</span>
            </div>
            <div className="type-row">
              <span className="type-label">Body/Button / 14·600</span>
              <span style={{ fontSize: 14, fontWeight: 600, lineHeight: '16px' }}>The quick brown fox</span>
            </div>
            <div className="type-row">
              <span className="type-label">Body/Caption / 12·500</span>
              <span style={{ fontSize: 12, fontWeight: 500, lineHeight: '16px' }}>The quick brown fox jumps over the lazy dog</span>
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section className="section">
          <h2 className="section-title">Buttons · Contained</h2>
          <div className="row">
            <Button variant="contained" buttonType="primary">Primary</Button>
            <Button variant="contained" buttonType="secondary">Secondary</Button>
            <Button variant="contained" buttonType="error">Error</Button>
            <Button variant="contained" buttonType="primary" disabled>Disabled</Button>
          </div>

          <h2 className="section-title" style={{ marginTop: 24 }}>Buttons · Text</h2>
          <div className="row">
            <Button variant="text" buttonType="primary">Primary</Button>
            <Button variant="text" buttonType="secondary">Secondary</Button>
            <Button variant="text" buttonType="primary" disabled>Disabled</Button>
          </div>

          <h2 className="section-title" style={{ marginTop: 24 }}>Buttons · Outlined</h2>
          <div className="row">
            <Button variant="outlined" buttonType="primary">Primary</Button>
            <Button variant="outlined" buttonType="secondary">Secondary</Button>
            <Button variant="outlined" buttonType="primary" disabled>Disabled</Button>
          </div>
        </section>

        {/* Text Fields */}
        <section className="section">
          <h2 className="section-title">Text Fields</h2>
          <div className="row" style={{ alignItems: 'flex-start' }}>
            <TextField
              label="Email"
              placeholder="example@mail.com"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              helperText="Введите корпоративный email"
            />
            <TextField
              label="Пароль"
              placeholder="Минимум 8 символов"
              type="password"
              error
              helperText="Пароль не совпадает"
            />
            <TextField
              label="Отключено"
              placeholder="Нельзя редактировать"
              disabled
            />
          </div>
        </section>

        {/* Chips */}
        <section className="section">
          <h2 className="section-title">Chips · Filled</h2>
          <div className="row">
            <Chip label="Default" color="default" />
            <Chip label="Primary" color="primary" />
            <Chip label="Success" color="success" />
            <Chip label="Error" color="error" />
            <Chip label="С удалением" color="primary" onDelete={() => alert('deleted')} />
          </div>

          <h2 className="section-title" style={{ marginTop: 24 }}>Chips · Outlined</h2>
          <div className="row">
            <Chip label="Default" variant="outlined" color="default" />
            <Chip label="Primary" variant="outlined" color="primary" />
            <Chip label="Success" variant="outlined" color="success" />
            <Chip label="Error" variant="outlined" color="error" />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
