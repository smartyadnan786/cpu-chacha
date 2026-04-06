import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, XCircle, RotateCw } from 'lucide-react';
import { Button } from './components/ui/button';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

const RoundRobinPage = () => {
  return (
    <>
      <Helmet>
        <title>Round Robin (RR) - CPU Scheduling Algorithm</title>
        <meta name="description" content="Learn about the Round Robin scheduling algorithm, its characteristics, advantages, disadvantages, and time complexity with interactive examples." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          <section className="py-20 bg-gradient-to-br from-accent/5 to-background">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                    <RotateCw className="w-6 h-6 text-accent" />
                  </div>
                  <h1 className="text-4xl md:text-5xl font-bold text-balance" style={{ letterSpacing: '-0.02em' }}>
                    Round Robin
                  </h1>
                </div>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-prose">
                  A preemptive scheduling algorithm designed for time-sharing systems, giving each process a fixed time quantum in circular rotation.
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
                  Round Robin allocates a fixed time quantum (typically 10-100ms) to each process. When a process's quantum expires, it's moved to the back of the ready queue, and the next process gets CPU time. This continues in circular fashion until all processes complete.
                </p>
                
                <div className="bg-muted rounded-xl p-6 mb-8">
                  <h3 className="text-xl font-semibold mb-4">Example scenario (Time Quantum = 4)</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3">
                      <span className="font-medium w-16">P1:</span>
                      <span className="text-muted-foreground">Arrives at t=0, needs 10ms</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-medium w-16">P2:</span>
                      <span className="text-muted-foreground">Arrives at t=1, needs 5ms</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-medium w-16">P3:</span>
                      <span className="text-muted-foreground">Arrives at t=2, needs 8ms</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">
                    Execution: P1(4ms) → P2(4ms) → P3(4ms) → P1(4ms) → P2(1ms) → P3(4ms) → P1(2ms)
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
                    <h3 className="font-semibold mb-2">Preemptive scheduling</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Processes are interrupted after their time quantum expires
                    </p>
                  </div>
                  <div className="bg-card rounded-xl p-6 border">
                    <h3 className="font-semibold mb-2">Fair CPU allocation</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Each process gets equal CPU time in rotation
                    </p>
                  </div>
                  <div className="bg-card rounded-xl p-6 border">
                    <h3 className="font-semibold mb-2">Time quantum critical</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Performance heavily depends on quantum size selection
                    </p>
                  </div>
                  <div className="bg-card rounded-xl p-6 border">
                    <h3 className="font-semibold mb-2">No starvation</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Every process eventually gets CPU time regardless of length
                    </p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-card rounded-2xl p-8 border mb-12"
              >
                <h2 className="text-2xl font-bold mb-4">Time quantum selection</h2>
                <div className="space-y-4">
                  <div>
                    <p className="font-medium mb-2">Too small (1-5ms)</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Excessive context switching overhead reduces CPU utilization and throughput
                    </p>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Optimal (10-100ms)</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Balances responsiveness with efficiency, suitable for most interactive systems
                    </p>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Too large (500ms+)</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Behaves like FCFS, losing the benefits of time-sharing and responsiveness
                    </p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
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
                      <span className="text-muted-foreground leading-relaxed">Fair allocation of CPU time</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">Good response time for interactive systems</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">No starvation of processes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">Suitable for time-sharing environments</span>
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
                      <span className="text-muted-foreground leading-relaxed">Higher average waiting time than SJF</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-destructive rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">Context switching overhead</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-destructive rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">Performance depends on quantum selection</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-destructive rounded-full mt-2"></div>
                      <span className="text-muted-foreground leading-relaxed">Not optimal for batch processing</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-card rounded-2xl p-8 border mb-12"
              >
                <h2 className="text-2xl font-bold mb-4">Time complexity</h2>
                <div className="space-y-4">
                  <div>
                    <p className="font-medium mb-2">Scheduling decision: <span className="text-accent font-mono">O(1)</span></p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Selecting the next process from the queue is constant time
                    </p>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Overall complexity: <span className="text-accent font-mono">O(n)</span></p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Processing all n processes requires linear time (with quantum overhead)
                    </p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="bg-accent text-accent-foreground rounded-2xl p-8 text-center"
              >
                <h2 className="text-2xl font-bold mb-4">Try Round Robin in the simulator</h2>
                <p className="text-lg mb-6 text-accent-foreground/90 max-w-2xl mx-auto">
                  Experiment with different time quantum values and see how Round Robin handles process scheduling in real-time.
                </p>
                <Button asChild size="lg" variant="outline" className="bg-accent-foreground text-accent hover:bg-accent-foreground/90">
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

export default RoundRobinPage;
