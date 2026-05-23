import { render, screen, waitFor } from '@testing-library/react';
import Home from '../app/page';

// Mock the global fetch
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({ 
        status: 'success', 
        message: 'API is running', 
        timestamp: '2023-01-01T00:00:00Z' 
    }),
  })
) as jest.Mock;

describe('Home Page Server Component', () => {
  beforeEach(() => {
    (global.fetch as jest.Mock).mockClear();
  });

  it('renders the heading and fetched API status', async () => {
    // Resolve the async server component
    const resolvedComponent = await Home();
    render(resolvedComponent);

    expect(screen.getByText('E-commerce Headless')).toBeInTheDocument();
    
    await waitFor(() => {
      expect(screen.getByText('API Backend Status (Laravel)')).toBeInTheDocument();
      expect(screen.getByText('API is running')).toBeInTheDocument();
    });
  });

  it('handles API failure gracefully', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
        status: 500
      })
    ) as jest.Mock;

    const resolvedComponent = await Home();
    render(resolvedComponent);

    await waitFor(() => {
      expect(screen.getByText(/API returned status: 500/i)).toBeInTheDocument();
    });
  });
});
