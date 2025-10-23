import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { KpiCard } from '../KpiCard';
import { Activity } from 'lucide-react';

describe('KpiCard', () => {
  it('renders title and value correctly', () => {
    render(
      <KpiCard
        title="Total Satellites"
        value={150}
        icon={Activity}
      />
    );

    expect(screen.getByText('Total Satellites')).toBeInTheDocument();
    expect(screen.getByText('150')).toBeInTheDocument();
  });

  it('shows loading skeleton when loading prop is true', () => {
    const { container } = render(
      <KpiCard
        title="Loading"
        value="--"
        icon={Activity}
        loading={true}
      />
    );

    expect(container.querySelector('.animate-pulse')).toBeInTheDocument();
  });

  it('renders trend when provided', () => {
    render(
      <KpiCard
        title="Active Conjunctions"
        value={25}
        icon={Activity}
        trend={{ value: 12, isPositive: true }}
      />
    );

    expect(screen.getByText(/12%/)).toBeInTheDocument();
  });
});
