import React from 'react';

const Privacy = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg mt-6">
      <h1 className="text-2xl font-bold mb-4">Privacy Policy</h1>

      <section className="mb-4">
        <h2 className="font-semibold">Information We Collect</h2>
        <p className="text-sm text-gray-700">We collect information you provide when you place orders or contact us (name, email, phone, shipping address). We also collect technical data such as IP address and browser information to help operate the site.</p>
      </section>

      <section className="mb-4">
        <h2 className="font-semibold">How We Use Data</h2>
        <p className="text-sm text-gray-700">Data is used to process orders, provide customer support (including WhatsApp communication), estimate shipping, and improve our services. We do not share personal data with third parties except where required for shipping or legal compliance.</p>
      </section>

      <section className="mb-4">
        <h2 className="font-semibold">Messaging & WhatsApp</h2>
        <p className="text-sm text-gray-700">When you message Thierry on WhatsApp you may provide information that is stored in your chat history on WhatsApp. Tkea237 does not access WhatsApp private logs; please avoid sharing sensitive details unless necessary for order processing.</p>
      </section>

      <section className="mb-4">
        <h2 className="font-semibold">Cookies & Analytics</h2>
        <p className="text-sm text-gray-700">We may use cookies and analytics tools to measure site usage and improve the user experience. You can disable cookies in your browser, although some features may be affected.</p>
      </section>

      <section className="mt-6 text-sm text-gray-600">
        <p>For privacy questions please contact Thierry: <a href="mailto:info@tkea237.example" className="text-primary">info@tkea237.example</a> or WhatsApp <a href="https://wa.me/821068879685" className="text-primary">+82 10 6887 9685</a>.</p>
      </section>
    </div>
  );
};

export default Privacy;
