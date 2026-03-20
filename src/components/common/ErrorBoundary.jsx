import React from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, RefreshCw } from 'lucide-react'

/**
 * Error Boundary Component
 * Catches and displays errors that occur in child components
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null, errorInfo: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    // Log error details for debugging
    console.error('Error caught by ErrorBoundary:', error, errorInfo)
    this.setState({
      error,
      errorInfo,
    })
  }

  resetError = () => {
    this.setState({ hasError: false, error: null, errorInfo: null })
    // Reload the page to reset state completely
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{ background: 'rgba(11, 11, 15, 0.95)', backdropFilter: 'blur(10px)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="max-w-md text-center px-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="mb-6"
            >
              <AlertTriangle size={64} className="mx-auto text-red-500 mb-4" />
              <h1 className="text-3xl font-bold text-white mb-3">Oops! Something went wrong</h1>
              <p className="text-gray-300 mb-6">
                We encountered an unexpected error. Please try refreshing the page or contact support if the problem persists.
              </p>

              {process.env.NODE_ENV === 'development' && this.state.error && (
                <details className="text-left bg-red-900/20 border border-red-700 rounded-lg p-4 mb-6 text-sm text-red-200">
                  <summary className="cursor-pointer font-semibold mb-2 text-red-300">Error Details (Dev Mode)</summary>
                  <pre className="whitespace-pre-wrap break-words text-xs overflow-auto max-h-48">
                    {this.state.error.toString()}
                    {'\n\n'}
                    {this.state.errorInfo?.componentStack}
                  </pre>
                </details>
              )}
            </motion.div>

            <motion.button
              onClick={this.resetError}
              className="btn-primary flex items-center justify-center gap-2 w-full"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <RefreshCw size={18} />
              Reload Page
            </motion.button>
          </div>
        </motion.div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
