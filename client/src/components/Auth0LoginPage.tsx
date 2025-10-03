import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { LogIn, Mail, Shield, Star, Heart, Truck, Zap } from 'lucide-react';
import { FaGoogle, FaFacebook, FaGithub, FaApple } from 'react-icons/fa';

const Auth0LoginPage: React.FC = () => {
  const { 
    isLoading, 
    isAuthenticated, 
    error, 
    user, 
    loginWithRedirect, 
    logout 
  } = useAuth0();

  // Handle loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-amber-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Handle authentication error
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-amber-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl border border-red-200 p-8 max-w-md w-full text-center">
          <div className="text-red-600 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Authentication Error</h2>
          <p className="text-red-600 mb-6">{error.message}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-red-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-red-700 transition-all duration-200"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // If user is authenticated, show welcome message
  if (isAuthenticated && user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-amber-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 max-w-md w-full text-center">
          <div className="mb-6">
            <img 
              src={user.picture} 
              alt={user.name} 
              className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-red-200"
            />
            <h2 className="text-2xl font-semibold text-gray-900">Welcome back!</h2>
            <p className="text-lg text-gray-600 mt-1">{user.name}</p>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
          
          <div className="space-y-4">
            <button
              onClick={() => window.location.href = '/'}
              className="w-full bg-gradient-to-r from-red-600 to-amber-600 text-white py-3 px-4 rounded-xl font-medium hover:from-red-700 hover:to-amber-700 transition-all duration-200"
            >
              Continue Shopping
            </button>
            
            <button
              onClick={() => logout({ 
                logoutParams: { returnTo: window.location.origin } 
              })}
              className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-xl font-medium hover:bg-gray-50 transition-all duration-200"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Login page for unauthenticated users
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-amber-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Mrugaya Jewelry
          </h1>
          <p className="text-lg text-gray-600">
            Sign in to access your account and continue shopping
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
          <div className="space-y-6">
            <div className="text-center">
              <LogIn className="w-12 h-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900">Welcome Back</h3>
              <p className="text-gray-600 mt-2">Choose your preferred login method</p>
            </div>

            {/* Auth0 Universal Login Button */}
            <div className="space-y-4">
              <button
                onClick={() => loginWithRedirect()}
                className="w-full bg-gradient-to-r from-red-600 to-amber-600 text-white py-4 px-6 rounded-xl font-medium hover:from-red-700 hover:to-amber-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all duration-200 flex items-center justify-center"
              >
                <Shield className="w-5 h-5 mr-3" />
                <span>Continue with Auth0</span>
              </button>

              {/* Social Login Options Info */}
              <div className="text-center">
                <p className="text-sm text-gray-500 mb-4">Login with your preferred social account:</p>
                <div className="flex justify-center space-x-4 text-2xl text-gray-400">
                  <FaGoogle className="hover:text-red-500 transition-colors" />
                  <FaFacebook className="hover:text-blue-600 transition-colors" />
                  <FaGithub className="hover:text-gray-800 transition-colors" />
                  <FaApple className="hover:text-gray-800 transition-colors" />
                </div>
              </div>
            </div>

            {/* Security Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start">
                <Shield className="w-5 h-5 text-blue-600 mt-0.5 mr-3" />
                <div className="text-sm">
                  <h4 className="font-medium text-blue-900">Secure Authentication</h4>
                  <p className="text-blue-700 mt-1">
                    We use Auth0's enterprise-grade security. Your data is protected with industry-leading encryption and security practices.
                  </p>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="bg-gradient-to-r from-amber-50 to-red-50 rounded-lg p-4 border border-amber-200">
              <h4 className="font-medium text-gray-900 mb-3">What you get with an account:</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center">
                  <Heart className="w-4 h-4 text-red-500 mr-3" />
                  Save your favorite jewelry pieces
                </li>
                <li className="flex items-center">
                  <Truck className="w-4 h-4 text-red-500 mr-3" />
                  Track your orders and shipments
                </li>
                <li className="flex items-center">
                  <Zap className="w-4 h-4 text-red-500 mr-3" />
                  Faster checkout with saved details
                </li>
                <li className="flex items-center">
                  <Star className="w-4 h-4 text-red-500 mr-3" />
                  Exclusive offers and early access
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-gray-500">
          <p>
            By signing in, you agree to our{' '}
            <a href="/terms" className="text-red-600 hover:underline">Terms of Service</a>
            {' '}and{' '}
            <a href="/privacy" className="text-red-600 hover:underline">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth0LoginPage;