import { AlertTriangle, RotateCcw } from "lucide-react";
import { Component, ReactNode } from "react";
import { useTranslation } from "@/hooks/useTranslation";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return <ErrorBoundaryFallback />;
    }

    return this.props.children;
  }
}

function ErrorBoundaryFallback() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -z-10"></div>

      <div className="container">
        <div className="max-w-2xl mx-auto">
          <div className="glass-effect p-12 rounded-2xl text-center">
            <AlertTriangle size={64} className="text-orange-500 mb-6 mx-auto" />

            <h2 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-4">
              {t('error.title')}
            </h2>

            <p className="text-gray-300 mb-8 text-lg">
              {t('error.description')}
            </p>

            <button
              onClick={() => window.location.reload()}
              className="btn-accent inline-flex items-center gap-2"
            >
              <RotateCcw size={18} />
              {t('error.reload')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ErrorBoundary;
