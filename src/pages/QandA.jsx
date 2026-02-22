import React from 'react';

const QandA = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg mt-6">
      <h1 className="text-2xl font-bold mb-4">Questions & Answers (Q&A)</h1>

      <div className="space-y-4">
        <div>
          <h3 className="font-semibold">How long does shipping to Cameroon take?</h3>
          <p className="text-sm text-gray-700">Shipping times vary by carrier and customs processing. Typical door-to-door delivery ranges from 2 to 6 weeks. For faster options, contact Thierry for an express quote.</p>
        </div>

        <div>
          <h3 className="font-semibold">Who pays import duties and taxes?</h3>
          <p className="text-sm text-gray-700">Import duties and local taxes are the responsibility of the buyer. We provide documentation to help customs clearance but cannot pay local duties on your behalf.</p>
        </div>

        <div>
          <h3 className="font-semibold">What payment methods are accepted?</h3>
          <p className="text-sm text-gray-700">We accept bank transfers and other methods by arrangement. For customers in Cameroon we can discuss mobile money or local payment partners — message Thierry on WhatsApp to arrange.</p>
        </div>

        <div>
          <h3 className="font-semibold">Do products have warranty?</h3>
          <p className="text-sm text-gray-700">Most devices include manufacturer warranty. Warranty coverage depends on the brand and model; contact Thierry for warranty details before purchase.</p>
        </div>

        <div>
          <h3 className="font-semibold">How do I request a return?</h3>
          <p className="text-sm text-gray-700">If a product is defective, message Thierry on WhatsApp with photos and order information. We'll review and provide return instructions. Return shipping may be required depending on the case.</p>
        </div>

        <div>
          <h3 className="font-semibold">How can I contact support?</h3>
          <p className="text-sm text-gray-700">Fastest way is WhatsApp: <a className="text-primary" href="https://wa.me/821068879685">+82 10 6887 9685</a>. You can also use the Contact page for other inquiries.</p>
        </div>
      </div>
    </div>
  );
};

export default QandA;
