import React, { useEffect } from 'react';
import { useAuthContext } from '../context/AuthContext';
import { useLocation } from 'wouter';
import { ArrowLeft, Shield, Users, Zap, Sparkles } from 'lucide-react';

const CustomLoginPage: React.FC = () => {
  const { isAuthenticated, isLoading, login } = useAuthContext();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (isAuthenticated) {
      const redirectPath = sessionStorage.getItem('authRedirectPath');
      if (redirectPath) {
        sessionStorage.removeItem('authRedirectPath');
        setLocation(redirectPath);
      } else {
        setLocation('/');
      }
    }
  }, [isAuthenticated, setLocation]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-amber-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-amber-50 to-orange-50">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <button
          onClick={() => setLocation('/')}
          className="flex items-center text-gray-600 hover:text-red-600 transition-colors duration-200 mb-8"
          data-testid="button-back-home"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Shopping
        </button>
      </div>

      <div className="flex min-h-screen">
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-red-600 to-amber-600 relative overflow-hidden">
          <div className="absolute inset-0 bg-black bg-opacity-20"></div>
          <div className="relative z-10 flex flex-col justify-center px-12 text-white">
            <div className="mb-8">
              <img 
                src="/logo4.png" 
                alt="Mrugaya Jewelry Logo" 
                className="h-20 w-auto mb-6 filter brightness-0 invert"
              />
              <h1 className="text-5xl font-serif font-bold mb-4">
                मृगया
                <span className="block text-3xl font-light text-amber-200">Mrugaya Jewelry</span>
              </h1>
              <p className="text-xl text-amber-100 leading-relaxed">
                Where tradition meets elegance. Discover authentic Maharashtrian jewelry crafted with love and heritage.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <Shield className="w-6 h-6 text-amber-300 mr-3" />
                <span className="text-amber-100">Secure & Trusted Platform</span>
              </div>
              <div className="flex items-center">
                <Users className="w-6 h-6 text-amber-300 mr-3" />
                <span className="text-amber-100">Join 10,000+ Happy Customers</span>
              </div>
              <div className="flex items-center">
                <Zap className="w-6 h-6 text-amber-300 mr-3" />
                <span className="text-amber-100">Quick & Easy Checkout</span>
              </div>
            </div>
          </div>
          
          <div className="absolute top-0 right-0 w-64 h-64 opacity-10">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <defs>
                <pattern id="jewelry-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                  <circle cx="20" cy="20" r="2" fill="currentColor" />
                  <circle cx="20" cy="0" r="1" fill="currentColor" />
                  <circle cx="0" cy="20" r="1" fill="currentColor" />
                  <circle cx="40" cy="20" r="1" fill="currentColor" />
                  <circle cx="20" cy="40" r="1" fill="currentColor" />
                </pattern>
              </defs>
              <rect width="200" height="200" fill="url(#jewelry-pattern)" />
            </svg>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-md w-full space-y-8">
            <div className="lg:hidden text-center mb-8">
              <img 
                src="/logo4.png" 
                alt="Mrugaya Jewelry Logo" 
                className="h-16 w-auto mx-auto mb-4"
              />
              <h2 className="text-3xl font-serif font-bold text-gray-900">Mrugaya Jewelry</h2>
              <p className="text-gray-600 mt-2">Traditional Maharashtrian Jewelry</p>
            </div>

            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <img 
                    src="/logo4.png" 
                    alt="Mrugaya Jewelry" 
                    className="h-12 w-auto"
                  />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  Welcome Back!
                </h2>
                <p className="text-gray-600 mb-8">
                  Sign in to access your jewelry collection and enjoy a personalized shopping experience.
                </p>
              </div>

              <div className="space-y-4">
                <button
                  onClick={login}
                  className="w-full flex items-center justify-center px-4 py-4 bg-gradient-to-r from-red-600 to-amber-600 text-white rounded-lg hover:from-red-700 hover:to-amber-700 transition-all duration-200 font-semibold text-lg shadow-lg"
                  data-testid="button-login-auth0"
                >
                  <Shield className="w-5 h-5 mr-3" />
                  Continue with Secure Login
                </button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">Secure login options will appear</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <div className="flex items-center justify-center p-3 border border-gray-200 rounded-lg bg-gray-50">
                    <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    <span className="text-gray-600 text-sm">Google Login Available</span>
                  </div>

                  <div className="flex items-center justify-center p-3 border border-gray-200 rounded-lg bg-gray-50">
                    <svg className="w-5 h-5 mr-3" fill="#1877F2" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    <span className="text-gray-600 text-sm">Facebook Login Available</span>
                  </div>

                  <div className="flex items-center justify-center p-3 border border-gray-200 rounded-lg bg-gray-50">
                    <svg className="w-5 h-5 mr-3" fill="#666" viewBox="0 0 24 24">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                    </svg>
                    <span className="text-gray-600 text-sm">Email Login Available</span>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-xs text-gray-500">
                    By continuing, you agree to our{' '}
                    <a href="#" className="text-red-600 hover:underline">Terms of Service</a>{' '}
                    and{' '}
                    <a href="#" className="text-red-600 hover:underline">Privacy Policy</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomLoginPage;