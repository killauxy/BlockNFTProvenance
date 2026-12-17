// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders BlockNFTProvenance title', () => {
    render(<App />);
    const titleElement = screen.getByText(/BlockNFTProvenance/i);
    expect(titleElement).toBeInTheDocument();
});
