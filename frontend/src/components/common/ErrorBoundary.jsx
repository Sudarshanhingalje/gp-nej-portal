import { Component } from 'react';
import { SectionFallback } from './SectionFallback';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Error handled gracefully by section fallback UI
  }

  handleReset = () => {
    this.setState({ hasError: false });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  render() {
    if (this.state.hasError) {
      return this.props.fallback || <SectionFallback onReset={this.handleReset} />;
    }
    return this.props.children;
  }
}
