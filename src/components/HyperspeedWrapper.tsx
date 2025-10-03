import React, { Component } from 'react';
import Hyperspeed from './HyperSpeed';
import SimpleBackground from './SimpleBackground';

interface HyperspeedWrapperProps {
  // Add any props you want to pass to Hyperspeed here
}

interface HyperspeedWrapperState {
  hasError: boolean;
  isLowPerformance: boolean;
}

class HyperspeedWrapper extends Component<HyperspeedWrapperProps, HyperspeedWrapperState> {
  constructor(props: HyperspeedWrapperProps) {
    super(props);
    this.state = { hasError: false, isLowPerformance: false };
  }

  static getDerivedStateFromError(error: Error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true };
  }

  componentDidMount() {
    // Check for low performance devices
    this.detectLowPerformance();
  }

  detectLowPerformance() {
    // Simple performance check - if device is low-end, use simplified version
    const isLowEndDevice = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
                          (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
                          (window.devicePixelRatio && window.devicePixelRatio > 2);
    
    if (isLowEndDevice) {
      this.setState({ isLowPerformance: true });
    }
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

    // For low performance devices, show a simpler background
    if (this.state.isLowPerformance) {
      return <SimpleBackground />;
    }

    return <Hyperspeed />;
  }
}

export default HyperspeedWrapper;