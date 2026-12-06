import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Projects from './Projects';

describe('Projects Component - Modal & Card Interactions', () => {
  it('renders project cards with accessible button roles and tags', () => {
    render(<Projects />);
    const cardButtons = screen.getAllByRole('button', { name: /View details for/i });
    expect(cardButtons.length).toBeGreaterThan(0);
  });

  it('clicking a project card opens the modal with project details and correct GitHub link, and Esc closes it', async () => {
    render(<Projects />);

    // Click on Tic-Tac-Toe card
    const tictactoeCard = screen.getByRole('button', {
      name: /View details for Tic-Tac-Toe Game with Unbeatable AI/i,
    });
    fireEvent.click(tictactoeCard);

    // Modal should open
    const modal = await screen.findByRole('dialog');
    expect(modal).toBeInTheDocument();
    expect(modal).toHaveAttribute('aria-modal', 'true');

    // Title inside modal
    const modalHeading = within(modal).getByRole('heading', {
      name: /Tic-Tac-Toe Game with Unbeatable AI/i,
    });
    expect(modalHeading).toBeInTheDocument();

    // GitHub link check
    const githubLink = within(modal).getByRole('link', { name: /View on GitHub/i });
    expect(githubLink).toBeInTheDocument();
    expect(githubLink).toHaveAttribute(
      'href',
      'https://github.com/parthbansal007/Tic-Tac-Toe-Game'
    );
    expect(githubLink).toHaveAttribute('target', '_blank');
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');

    // Press Escape to close modal
    fireEvent.keyDown(window, { key: 'Escape' });

    // Modal should close
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('allows opening modal via Enter key on the card and closing via close button', async () => {
    render(<Projects />);

    const healthHubCard = screen.getByRole('button', {
      name: /View details for Health Hub Pro/i,
    });
    fireEvent.keyDown(healthHubCard, { key: 'Enter' });

    const modal = await screen.findByRole('dialog');
    expect(modal).toBeInTheDocument();

    const closeBtn = screen.getByRole('button', { name: /Close modal/i });
    fireEvent.click(closeBtn);

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('displays PricePilot AI project and filters by category', async () => {
    render(<Projects />);

    const pricePilotCard = screen.getByRole('button', {
      name: /View details for PricePilot AI/i,
    });
    expect(pricePilotCard).toBeInTheDocument();

    fireEvent.click(pricePilotCard);
    const modal = await screen.findByRole('dialog');
    const githubLink = within(modal).getByRole('link', { name: /View on GitHub/i });
    expect(githubLink).toHaveAttribute('href', 'https://github.com/parthbansal007/PricePilot');

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    const webFilterBtn = screen.getByRole('button', { name: 'Web' });
    fireEvent.click(webFilterBtn);

    await waitFor(() => {
      expect(
        screen.queryByRole('button', { name: /View details for PricePilot AI/i })
      ).not.toBeInTheDocument();
    });
    expect(
      screen.getByRole('button', { name: /View details for Health Hub Pro/i })
    ).toBeInTheDocument();
  });
});
