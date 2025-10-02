import React, { Component } from 'react';
import Hyperspeed from './HyperSpeed';

interface HyperspeedWrapperProps {
  // Add any props you want to pass to Hyperspeed here
}

interface HyperspeedWrapperState {
  hasError: boolean;
}

class HyperspeedWrapper extends Component<HyperspeedWrapperProps, HyperspeedWrapperState> {
  constructor(props: HyperspeedWrapperProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // You can also log the error to an error reporting service
    console.error('Hyperspeed WebGL Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return (
        <div className="w-full h-full bg-gradient-to-br from-black via-violet-900/20 to-black">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-violet-900/10 to-transparent"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/5 to-transparent"></div>
        </div>
      );
    }

    return <Hyperspeed />;
  }
}

export default HyperspeedWrapper;