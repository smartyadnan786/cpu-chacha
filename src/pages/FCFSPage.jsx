import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
const FCFSPage = () => {
  return (
    <>
      <Helmet>
        <title>First Come First Serve (FCFS) - CPU Scheduling Algorithm</title>
        <meta name="description" content="Learn about the FCFS scheduling algorithm, its characteristics, advantages, disadvantages, and time complexity with interactive examples." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          <section className="py-20 bg-gradient-to-br from-primary/5 to-background">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <h1 className="text-4xl md:text-5xl font-bold text-balance" style={{ letterSpacing: '-0.02em' }}>
                    First Come First Serve
                  </h1>
                </div>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-prose">
                  The simplest CPU scheduling algorithm that executes processes in the exact order they arrive in the ready queue.
                </p>
              </motion.div>
            </div>
          </section>
          
          <section className="py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="prose prose-lg max-w-none"
              >
                <h2 className="text-3xl font-bold mb-6">How it works</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  FCFS operates like a queue at a ticket counter. The first process to arrive gets CPU time first, and subsequent processes wait their turn. Once a process starts execution, it runs to completion without interruption.
                </p>
                
                <div className="bg-muted rounded-xl p-6 mb-8">
                  <h3 className="text-xl font-semibold mb-4">Example scenario</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3">
                      <span className="font-medium w-16">P1:</span>
                      <span className="text-muted-foreground">Arrives at t=0, needs 8ms</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-medium w-16">P2:</span>
                      <span className="text-muted-foreground">Arrives at t=1, needs 4ms</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-medium w-16">P3:</span>
                      <span className="text-muted-foreground">Arrives at t=2, needs 2ms</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">
                    Execution order: P1 → P2 → P3 (regardless of burst times)
                  </p>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h2 className="text-3xl font-bold mb-6">Key characteristics</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                  <div className="bg-card rounded-xl p-6 border">
                    <h3 className="font-semibold mb-2">Non-preemptive</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Once a process starts, it runs until completion without interruption
                    </p>
                  </div>
                  <div className="bg-card rounded-xl p-6 border">
                    <h3 className="font-semibold mb-2">Simple implementation</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Uses a basic FIFO queue structure for process management
                    </p>
                  </div>
                  <div className="bg-card rounded-xl p-6 border">
                    <h3 className="font-semibold mb-2">No starvation</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Every process eventually gets CPU time in arrival order
                    </p>
                  </div>
                  <div className="bg-card rounded-xl p-6 border">
                    <h3 className="font-semibold mb-2">Convoy effect</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Short processes may wait behind long ones, reducing efficiency
                    </p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
              >
                <div>
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <CheckCircle2 className="w-6 h-6 text-secondary" />
                    Advantages
                  </h2>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">Easy to understand and implement</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">Fair in terms of arrival order</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">No overhead from context switching</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">Suitable for batch processing systems</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <XCircle className="w-6 h-6 text-destructive" />
                    Disadvantages
                  </h2>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-destructive rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">High average waiting time</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-destructive rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">Convoy effect reduces CPU utilization</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-destructive rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">Not suitable for time-sharing systems</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-destructive rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">Poor response time for interactive processes</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-card rounded-2xl p-8 border mb-12"
              >
                <h2 className="text-2xl font-bold mb-4">Time complexity</h2>
                <div className="space-y-4">
                  <div>
                    <p className="font-medium mb-2">Scheduling decision: <span className="text-primary font-mono">O(1)</span></p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Selecting the next process is constant time (first in queue)
                    </p>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Overall complexity: <span className="text-primary font-mono">O(n)</span></p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Processing all n processes requires linear time
                    </p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-primary text-primary-foreground rounded-2xl p-8 text-center"
              >
                <h2 className="text-2xl font-bold mb-4">Try FCFS in the simulator</h2>
                <p className="text-lg mb-6 text-primary-foreground/90 max-w-2xl mx-auto">
                  See how FCFS handles different process configurations and compare its performance with other algorithms.
                </p>
                <Button asChild size="lg" variant="secondary">
                  <Link to="/simulator">
                    Launch Interactive Simulator
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </section>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default FCFSPage;
