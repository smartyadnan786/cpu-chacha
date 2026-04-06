import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Github, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t bg-muted text-muted-foreground mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-lg mb-4">
              <Cpu className="w-5 h-5 text-primary" />
              <span className="text-foreground">CPU Scheduling Algorithms</span>
            </div>
            <p className="text-sm leading-relaxed">
              An interactive educational platform for learning and visualizing CPU scheduling algorithms.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/fcfs" className="hover:text-primary transition-colors duration-200">
                  FCFS Algorithm
                </Link>
              </li>
              <li>
                <Link to="/sjf" className="hover:text-primary transition-colors duration-200">
                  SJF Algorithm
                </Link>
              </li>
              <li>
                <Link to="/round-robin" className="hover:text-primary transition-colors duration-200">
                  Round Robin
                </Link>
              </li>
              <li>
                <Link to="/simulator" className="hover:text-primary transition-colors duration-200">
                  Interactive Simulator
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-4">Connect</h3>
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary transition-colors duration-200" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors duration-200" aria-label="Email">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
          <p>© 2026 CPU Scheduling Algorithms. Educational resource.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary transition-colors duration-200">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
