import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Zap, RotateCw, BarChart3 } from 'lucide-react';
import { Button } from './components/ui/button';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

const HomePage = () => {
  const algorithms = [
    {
      icon: Clock,
      name: 'First Come First Serve',
      path: '/fcfs',
      description: 'Processes are executed in the order they arrive in the ready queue',
      color: 'hsl(var(--process-color-1))'
    },
    {
      icon: Zap,
      name: 'Shortest Job First',
      path: '/sjf',
      description: 'Selects the process with the smallest burst time for execution',
      color: 'hsl(var(--process-color-2))'
    },
    {
      icon: RotateCw,
      name: 'Round Robin',
      path: '/round-robin',
      description: 'Each process gets a fixed time quantum in circular rotation',
      color: 'hsl(var(--process-color-3))'
    }
  ];
  
  return (
    <>
      <Helmet>
        <title>CPU Scheduling Algorithms - Interactive Learning Platform</title>
        <meta name="description" content="Learn and visualize CPU scheduling algorithms including FCFS, SJF, and Round Robin with interactive simulations and real-time Gantt charts." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          <section className="relative min-h-[100dvh] flex items-center bg-gradient-to-br from-primary/5 via-background to-secondary/5">
            <div className="absolute inset-0 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1650278795309-26295c74cf2b"
                alt="Abstract visualization of CPU scheduling and process management"
                className="w-full h-full object-cover opacity-10"
              />
            </div>
            
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl"
              >
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance" style={{ letterSpacing: '-0.02em' }}>
                  Master CPU Scheduling Algorithms
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-prose">
                  Explore how operating systems manage process execution with interactive visualizations, real-time Gantt charts, and detailed performance metrics.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button asChild size="lg" className="bg-primary">
                    <Link to="/simulator">
                      Start Interactive Simulator
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/comparison">
                      Compare Algorithms
                    </Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </section>
          
          <section className="py-20 bg-muted/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
                  Understanding CPU scheduling
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  CPU scheduling determines which process runs at any given time, directly impacting system performance and responsiveness.
                </p>
              </motion.div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <span className="text-2xl font-bold text-primary">1</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">Process arrival</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          Processes enter the ready queue at different arrival times, each requiring CPU time to complete execution.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                        <span className="text-2xl font-bold text-secondary">2</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">Algorithm selection</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          The scheduler applies an algorithm to determine execution order, balancing fairness and efficiency.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                        <span className="text-2xl font-bold text-accent">3</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">Performance metrics</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          Measure waiting time, turnaround time, and throughput to evaluate scheduling effectiveness.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="bg-card rounded-2xl p-8 border shadow-lg"
                >
                  <h3 className="text-xl font-semibold mb-4">Key concepts</h3>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                      <span className="leading-relaxed"><strong>Arrival Time:</strong> When a process enters the ready queue</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                      <span className="leading-relaxed"><strong>Burst Time:</strong> CPU time required for process completion</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                      <span className="leading-relaxed"><strong>Waiting Time:</strong> Time spent in the ready queue</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                      <span className="leading-relaxed"><strong>Turnaround Time:</strong> Total time from arrival to completion</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                      <span className="leading-relaxed"><strong>Context Switch:</strong> Overhead when switching between processes</span>
                    </li>
                  </ul>
                </motion.div>
              </div>
            </div>
          </section>
          
          <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
                  Explore scheduling algorithms
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Each algorithm offers different trade-offs between simplicity, fairness, and performance.
                </p>
              </motion.div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {algorithms.map((algo, index) => (
                  <motion.div
                    key={algo.path}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Link
                      to={algo.path}
                      className="block bg-card rounded-2xl p-6 border hover:shadow-lg transition-all duration-200 hover:-translate-y-1 h-full"
                    >
                      <div
                        className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                        style={{ backgroundColor: `${algo.color}20` }}
                      >
                        <algo.icon className="w-6 h-6" style={{ color: algo.color }} />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{algo.name}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                        {algo.description}
                      </p>
                      <div className="flex items-center text-sm font-medium" style={{ color: algo.color }}>
                        Learn more
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
          
          <section className="py-20 bg-primary text-primary-foreground">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
                    Try the interactive simulator
                  </h2>
                  <p className="text-lg leading-relaxed mb-6 text-primary-foreground/90">
                    Configure custom process sets, run simulations, and visualize results with animated Gantt charts and detailed performance metrics.
                  </p>
                  <Button asChild size="lg" variant="secondary">
                    <Link to="/simulator">
                      Launch Simulator
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                  </Button>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="grid grid-cols-2 gap-4"
                >
                  <div className="bg-primary-foreground/10 rounded-xl p-6 backdrop-blur-sm">
                    <BarChart3 className="w-8 h-8 mb-3" />
                    <h3 className="font-semibold mb-1">Visual analytics</h3>
                    <p className="text-sm text-primary-foreground/80">Real-time Gantt charts</p>
                  </div>
                  <div className="bg-primary-foreground/10 rounded-xl p-6 backdrop-blur-sm">
                    <Clock className="w-8 h-8 mb-3" />
                    <h3 className="font-semibold mb-1">Performance data</h3>
                    <p className="text-sm text-primary-foreground/80">Detailed metrics</p>
                  </div>
                  <div className="bg-primary-foreground/10 rounded-xl p-6 backdrop-blur-sm">
                    <Zap className="w-8 h-8 mb-3" />
                    <h3 className="font-semibold mb-1">Quick examples</h3>
                    <p className="text-sm text-primary-foreground/80">Pre-loaded scenarios</p>
                  </div>
                  <div className="bg-primary-foreground/10 rounded-xl p-6 backdrop-blur-sm">
                    <RotateCw className="w-8 h-8 mb-3" />
                    <h3 className="font-semibold mb-1">Compare results</h3>
                    <p className="text-sm text-primary-foreground/80">Side-by-side analysis</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default HomePage;
