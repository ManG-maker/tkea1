import React from 'react';

const Contact = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg mt-6">
      <h1 className="text-2xl font-bold mb-4">Contact Thierry — Tkea237</h1>
      <div className="flex flex-col sm:flex-row gap-6 items-start">
        <img src="/assets/20260221_141429.jpg" alt="Thierry Mboutcheka" className="w-32 h-32 rounded-full object-cover" />
        <div>
          <p className="mb-3">Hello I’m Thierry Mboutcheka, founder of Tkea237. We import authentic Korean electronics and help ship them to customers across Africa, with an emphasis on Cameroon.</p>

          <p className="mb-2"><strong>Phone / WhatsApp</strong>: <a href="tel:+821068879685" className="text-primary">+82 10 6887 9685</a></p>
          <p className="mb-4">The fastest way to reach me is WhatsApp  I typically respond to product inquiries, shipping quotes and order updates there.</p>

          <a href="https://wa.me/821068879685?text=Hello%20Thierry%2C%20I%27m%20interested%20in%20your%20products." target="_blank" rel="noreferrer" className="btn btn-success">Message on WhatsApp</a>

          <div className="mt-6">
            <h3 className="font-semibold">Support Topics</h3>
            <ul className="list-disc list-inside text-sm text-gray-700">
              <li>Order & tracking</li>
              <li>Shipping & customs</li>
              <li>Warranty & returns</li>
              <li>Product sourcing requests</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-6 text-sm text-gray-600">
        <p>Office hours: Mon–Sat, 09:00–18:00 (KST). Response times vary; WhatsApp is recommended for quickest replies.</p>
      </div>
    </div>
  );
};

export default Contact;
