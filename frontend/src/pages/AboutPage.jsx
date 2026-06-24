import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AboutPage = () => {
  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">About Plant Nursery</h1>

        <div className="bg-white p-8 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            At Plant Nursery, we believe that every home deserves to be surrounded by the beauty and health benefits of plants. 
            Our mission is to make plant shopping easy, accessible, and enjoyable for everyone, whether you're a seasoned plant parent 
            or just starting your green journey.
          </p>

          <h2 className="text-2xl font-bold mb-4 text-gray-800">What We Offer</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
            <li>Premium quality indoor and outdoor plants</li>
            <li>Expert plant care guidance and resources</li>
            <li>Professional landscaping and gardening services</li>
            <li>Fast and secure delivery to your doorstep</li>
            <li>Dedicated customer support</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4 text-gray-800">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600">
            <div>
              <h3 className="font-semibold mb-2">Quality Assurance</h3>
              <p>All our plants are carefully selected and maintained to ensure they reach you in perfect condition.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Expert Support</h3>
              <p>Our team of plant experts is always ready to help you choose the right plants for your space.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Competitive Prices</h3>
              <p>We offer the best prices in the market without compromising on quality.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Fast Delivery</h3>
              <p>Enjoy quick and reliable delivery services across the country.</p>
            </div>
          </div>
        </div>

        <div className="bg-primary-50 p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Contact Us</h2>
          <p className="text-gray-600 mb-4">Have questions? We'd love to hear from you!</p>
          <div className="space-y-2 text-gray-600">
            <p><strong>Email:</strong> info@plantnursery.com</p>
            <p><strong>Phone:</strong> +1 (555) 123-4567</p>
            <p><strong>Address:</strong> 123 Garden Street, Plant City, PC 12345</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AboutPage;
