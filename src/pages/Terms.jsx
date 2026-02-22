import React from 'react';

const Terms = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg mt-6">
      <h1 className="text-2xl font-bold mb-4">Terms & Conditions</h1>

      <section className="mb-4">
        <h2 className="font-semibold">Ordering</h2>
        <p className="text-sm text-gray-700">By placing an order through Tkea237 you agree to these terms. Orders are subject to availability and confirmation of payment.</p>
      </section>

      <section className="mb-4">
        <h2 className="font-semibold">Pricing & Payment</h2>
        <p className="text-sm text-gray-700">Prices shown are in USD and exclude shipping, customs and local taxes unless otherwise stated. We accept payment methods listed on the site; bank transfer, mobile money and other methods may be available per arrangement.</p>
      </section>

      <section className="mb-4">
        <h2 className="font-semibold">Shipping & Delivery</h2>
        <p className="text-sm text-gray-700">Shipping times vary depending on destination and customs. Customers in Cameroon should expect additional time for customs clearance. Shipping estimates are provided at checkout.</p>
      </section>

      <section className="mb-4">
        <h2 className="font-semibold">Customs, Duties & Taxes</h2>
        <p className="text-sm text-gray-700">Import duties and taxes are the responsibility of the customer. Tkea237 can provide documentation to assist with customs clearance but cannot guarantee duty amounts.</p>
      </section>

      <section className="mb-4">
        <h2 className="font-semibold">Returns & Warranty</h2>
        <p className="text-sm text-gray-700">Products come with manufacturer warranties where applicable. For defects or returns, contact Thierry via WhatsApp for instructions. Return shipping costs are handled per agreement.</p>
      </section>

      <section className="mb-4">
        <h2 className="font-semibold">Limitation of Liability</h2>
        <p className="text-sm text-gray-700">Tkea237 is not liable for indirect or consequential losses. Our liability for direct loss is limited to the purchase price of the product.</p>
      </section>

      <section className="mt-6 text-sm text-gray-600">
        <p>Questions about these terms? Contact Thierry on WhatsApp: <a href="https://wa.me/821068879685" className="text-primary">+82 10 6887 9685</a></p>
      </section>
    </div>
  );
};

export default Terms;
