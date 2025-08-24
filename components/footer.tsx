import Link from "next/link";
import { CloudIcon } from "lucide-react";

function Footer() {
  return (
    <footer className="glassmorphism py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <CloudIcon className="h-8 w-8 text-blue-400 mr-2" />
            <span className="text-xl font-bold text-gradient">
              CloudMonitor
            </span>
          </div>
          <div className="text-center md:text-left mb-4 md:mb-0 text-gray-300">
            <p>&copy; 2024 CloudMonitor, Inc. All Rights Reserved.</p>
            <p>
              Your trusted partner for real-time cloud monitoring and
              performance optimization.
            </p>
          </div>
          <div className="flex gap-4">
            <Link
              href="#"
              className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
