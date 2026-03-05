import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Shield, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">About Mr.Dr.</h3>
            <p className="text-sm leading-relaxed">
              Advanced AI-powered medical assistance platform providing personalized
              health assessments and recommendations. Your trusted partner in healthcare.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Important</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2">
                <Shield className="h-4 w-4 text-trustBlue-400" />
                <span>HIPAA Compliant</span>
              </li>
              <li className="flex items-center space-x-2">
                <Heart className="h-4 w-4 text-trustBlue-400" />
                <span>Not a substitute for medical advice</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-trustBlue-400" />
                <span>support@mrdr.health</span>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-trustBlue-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-trustBlue-400 transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-trustBlue-400 transition-colors">
                  Medical Disclaimer
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-slate-400">
              © {new Date().getFullYear()} Mr.Dr. All rights reserved.
            </p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-4 md:mt-0"
            >
              <p className="text-xs text-slate-500 font-display tracking-wider">
                ✨ Crafted by <span className="text-trustBlue-400 font-semibold">Mr.Dr. by GS</span>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
