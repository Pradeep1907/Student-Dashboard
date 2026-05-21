const Footer = () => {
  return (
    <footer className="mt-12 py-8 border-t border-gray-200">
      <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <div className="flex items-center space-x-6">
          <a href="#" className="text-xs text-gray-500 hover:text-primary transition-colors">Technical Support</a>
          <a href="#" className="text-xs text-gray-500 hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="text-xs text-gray-500 hover:text-primary transition-colors">Contact Us</a>
        </div>
        <p className="text-xs text-gray-400">
          © 2026 UniDash. All rights reserved. Empowering Education.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
