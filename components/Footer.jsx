const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 z-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">

        {/* Logo */}
        <div>
          <h2 className="text-2xl font-bold text-indigo-400">
            We Creatorz
          </h2>
          <p className="text-gray-400 mt-2">
            Creating modern digital experiences.
          </p>
        </div>

        {/* Navigation */}


        {/* Contact */}
        <div className="text-center md:text-right text-gray-400">
          <p>Email: info@wecreatorz.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>

      </div>

      <hr className="border-gray-700 my-6" />

      <p className="text-center text-gray-500">
        © 2026 We Creatorz. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;