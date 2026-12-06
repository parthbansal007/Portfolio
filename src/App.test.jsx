import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from './App';

// Mock matchMedia for window since jsdom doesn't have it
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // Deprecated
    removeListener: vi.fn(), // Deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Mock ResizeObserver
global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};

// Mock components that might cause issues in jsdom (like 3D Canvas or Spline)
vi.mock('./components/SplineExperience', () => ({
  default: () => <div data-testid="mock-spline-bg" />
}));

describe('Portfolio App Comprehensive Tests', () => {
  it('renders the main App container without crashing', () => {
    const { container } = render(<App />);
    expect(container.firstChild).toHaveClass('min-h-screen');
  });

  it('renders the Navbar with key navigation links and without a theme toggle switch', () => {
    render(<App />);
    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getAllByText(/Home/i)[0]).toBeInTheDocument();
    expect(screen.getAllByText(/About/i)[0]).toBeInTheDocument();
    expect(screen.getAllByText(/Projects/i)[0]).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Switch to (light|dark) mode/i })).not.toBeInTheDocument();
  });

  it('renders all major sections of the portfolio', () => {
    render(<App />);
    
    // Test for Hero section content (matches multiple due to sr-only element)
    expect(screen.getAllByText(/Software engineer/i)[0]).toBeInTheDocument();
    
    // Test for About section
    expect(screen.getAllByText('About')[0]).toBeInTheDocument();
    
    // Test for Skills section
    expect(screen.getAllByText('Skills')[0]).toBeInTheDocument();
    expect(screen.getByText('Core CS Fundamentals')).toBeInTheDocument();
    expect(screen.getByText('Soft Skills')).toBeInTheDocument();
    
    // Test for Projects section
    expect(screen.getAllByText(/Featured/i)[0]).toBeInTheDocument();
    expect(screen.getByText(/PricePilot AI/i)).toBeInTheDocument();

    // Test for Education & Hackathons/Certifications section
    expect(screen.getByText('Hackathons & Certifications')).toBeInTheDocument();
    expect(screen.getByText(/Google Cloud Certified Associate Data Practitioner/i)).toBeInTheDocument();
    expect(screen.getByText(/Solution Challenge 2026/i)).toBeInTheDocument();
    
    // Test for Contact section (Text is broken across span, so we look for part of it)
    expect(screen.getByText(/Let's Connect/i)).toBeInTheDocument();
  });

  it('renders the custom cursor on desktop viewport', () => {
    // By default, matchMedia returns false for max-width: 768px (i.e. it is desktop)
    const { container } = render(<App />);
    const cursorEles = container.getElementsByClassName('mix-blend-screen');
    expect(cursorEles.length).toBeGreaterThan(0);
  });

  it('conditionally hides the SplineBackground and custom cursor on mobile viewports', () => {
    window.matchMedia = vi.fn().mockImplementation(query => ({
      matches: query === '(max-width: 768px)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const { container } = render(<App />);
    expect(screen.queryByTestId('mock-spline-bg')).not.toBeInTheDocument();
    const cursorEles = container.getElementsByClassName('mix-blend-screen');
    expect(cursorEles.length).toBe(0);
  });

  it('verifies the blur transition element connects the Hero and About sections', () => {
    const { container } = render(<App />);
    const blurElement = container.querySelector('.w-full.h-\\[16vh\\].pointer-events-none.relative.z-20');
    expect(blurElement).toBeInTheDocument();
    expect(blurElement).toHaveStyle({ backdropFilter: 'blur(12px)' });
  });

  it('tests interaction: submitting the contact form', async () => {
    render(<App />);
    
    const nameInput = screen.getByPlaceholderText(/Peter Parker|John Doe/i);
    const emailInput = screen.getByPlaceholderText(/peter123@example\.com|john@example\.com/i);
    const messageInput = screen.getByPlaceholderText(/Hello Parth/i);
    const submitBtn = screen.getByRole('button', { name: /Send Message/i });

    expect(nameInput).toBeInTheDocument();
    expect(emailInput).toBeInTheDocument();
    expect(messageInput).toBeInTheDocument();
    expect(submitBtn).toBeInTheDocument();

    // Simulate typing
    fireEvent.change(nameInput, { target: { value: 'Test User' } });
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(messageInput, { target: { value: 'Hello World!' } });

    expect(nameInput.value).toBe('Test User');
    expect(emailInput.value).toBe('test@example.com');
    expect(messageInput.value).toBe('Hello World!');
  });
});
