import React from 'react';
import toast from 'react-hot-toast';

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_: Error) {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
    toast.error('Something went wrong. Please refresh.', { position: 'top-center' });
  }

  render() {
    if (this.state.hasError) {
      return <div className="text-red-600 text-center mt-20">Unexpected error occurred.</div>;
    }

    return this.props.children;
  }
}