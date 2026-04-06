import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, XCircle, Zap } from 'lucide-react';
import { Button } from './components/ui/button';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

const SJFPage = () => {
  return (
    <>
      <Helmet>
        <title>Shortest Job First (SJF) - CPU Scheduling Algorithm</title>
        <meta name="description" content="Learn about the SJF scheduling algorithm, its characteristics, advantages, disadvantages, and time complexity with interactive examples." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          <section className="py-20 bg-gradient-to-br from-secondary/5 to-background">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                    <Zap className="w-6 h-6 text-secondary" />
                  </div>
                  <h1 className="text-4xl md:text-5xl font-bold text-balance" style={{ letterSpacing: '-0.02em' }}>
                    Shortest Job First
                  </h1>
                </div>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-prose">
                  An optimal scheduling algorithm that selects the process with the smallest burst time for execution, minimizing average waiting time.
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
                  SJF prioritizes processes based on their burst time rather than arrival order. When the CPU becomes available, the scheduler selects the process with the shortest remaining execution time from all available processes in the ready queue.
                </p>
                
                <div className="bg-muted rounded-xl p-6 mb-8">
                  <h3 className="text-xl font-semibold mb-4">Example scenario</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3">
                      <span className="font-medium w-16">P1:</span>
                      <span className="text-muted-foreground">Arrives at t=0, needs 3ms</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-medium w-16">P2:</span>
                      <span className="text-muted-foreground">Arrives at t=1, needs 6ms</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-medium w-16">P3:</span>
                      <span className="text-muted-foreground">Arrives at t=2, needs 3ms</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-medium w-16">P4:</span>
                      <span className="text-muted-foreground">Arrives at t=3, needs 2ms</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">
                    Execution order: P1 → P4 → P3 → P2 (sorted by burst time)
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
                    <h3 className="font-semibold mb-2">Optimal average waiting time</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Provably minimizes average waiting time among all scheduling algorithms
                    </p>
                  </div>
                  <div className="bg-card rounded-xl p-6 border">
                    <h3 className="font-semibold mb-2">Non-preemptive variant</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Once started, a process runs to completion without interruption
                    </p>
                  </div>
                  <div className="bg-card rounded-xl p-6 border">
                    <h3 className="font-semibold mb-2">Requires burst time knowledge</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Must know or predict process execution time in advance
                    </p>
                  </div>
                  <div className="bg-card rounded-xl p-6 border">
                    <h3 className="font-semibold mb-2">Potential starvation</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Long processes may wait indefinitely if short ones keep arriving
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
                      <span className="text-muted-foreground leading-relaxed">Minimizes average waiting time</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">Better throughput than FCFS</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">Optimal for batch systems with known burst times</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">Reduces average turnaround time</span>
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
                      <span className="text-muted-foreground leading-relaxed">Difficult to predict burst time accurately</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-destructive rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">Can cause starvation of long processes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-destructive rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">Not practical for interactive systems</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-destructive rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">Requires sorting overhead for process selection</span>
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
                    <p className="font-medium mb-2">Scheduling decision: <span className="text-secondary font-mono">O(n)</span></p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Finding the shortest job requires scanning all available processes
                    </p>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Overall complexity: <span className="text-secondary font-mono">O(n²)</span></p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Each of n processes requires finding the minimum from remaining processes
                    </p>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Optimized with priority queue: <span className="text-secondary font-mono">O(n log n)</span></p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Using a min-heap reduces selection time to logarithmic
                    </p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-secondary text-secondary-foreground rounded-2xl p-8 text-center"
              >
                <h2 className="text-2xl font-bold mb-4">Try SJF in the simulator</h2>
                <p className="text-lg mb-6 text-secondary-foreground/90 max-w-2xl mx-auto">
                  Compare SJF performance against FCFS and Round Robin to see how burst time optimization affects waiting times.
                </p>
                <Button asChild size="lg" variant="outline" className="bg-secondary-foreground text-secondary hover:bg-secondary-foreground/90">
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

export default SJFPage;
