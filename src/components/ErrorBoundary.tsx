import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Graceful shrine recovery screen
  }

  private handleReset = () => {
    try {
      window.localStorage.removeItem('hatsumode_2027_draws_v1');
    } catch {
      // ignore
    }
    this.setState({ hasError: false });
    window.location.href = window.location.pathname;
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-washi p-6">
          <div className="washi-panel max-w-md rounded-2xl p-8 text-center">
            <p className="font-serif-jp text-2xl font-bold text-shu">お清め · Reset Needed</p>
            <p className="mt-3 text-sm leading-relaxed text-sumi-muted">
              Something unexpected interrupted your shrine session (for example, corrupted saved
              browser data). Clearing saved draws will restore a clean experience.
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="mt-5 rounded-xl bg-shu px-5 py-2.5 text-sm font-semibold text-washi hover:bg-shu-dark"
            >
              Reset Saved Data &amp; Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
