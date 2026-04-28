import React from 'react';
import MapComponent from './components/MapComponent';
import SafetyTips from './components/SafetyTips';
import './App.css';

function App() {
    return (
        <div className="App">
            <header className="App-header">
                <h1>Ζώνες Ασφαλούς Κολύμβησης</h1>
                <p className="App-subtitle">Ελέγξτε το χάρτη για περιοχές με χαμηλή ρύπανση για ασφαλές κολύμπι.</p>
            </header>

            <div className="content">
                <div className="map-container">
                    <MapComponent />
                </div>
                <SafetyTips />
            </div>

            <footer className="App-footer">
                <p>Δανιήλ Χατζηιωαννίδης 2021233 danxatzi@outlook.com</p>
                <p> Παντελής Βασιλειάδης 2019014 Telis0123@gmail.com</p>
            </footer>
        </div>
    );
}

export default App;
