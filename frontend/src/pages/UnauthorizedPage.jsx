import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const UnauthorizedPage = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-800 mb-4">403</h1>
          <p className="text-2xl text-gray-600 mb-4">Access Denied</p>
          <p className="text-gray-500 mb-8">You don't have permission to access this page.</p>
          <a href="/" className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition inline-block">
            Go Home
          </a>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default UnauthorizedPage;
