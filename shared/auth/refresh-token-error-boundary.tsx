'use client';

import React from 'react';

import { RefreshTokenClient } from './refresh-client';

interface RefreshTokenErrorBoundaryProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
}

export class RefreshTokenErrorBoundary extends React.Component<
  RefreshTokenErrorBoundaryProps,
  { hasError: boolean }
> {
  constructor(props: RefreshTokenErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: { digest?: string } & Error) {
    if (error.digest === 'UNAUTHORIZED') {
      return { hasError: true };
    }
    throw error;
  }

  reset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <RefreshTokenClient fallback={this.props.fallback} reset={this.reset} />
      );
    }
    return this.props.children;
  }
}
