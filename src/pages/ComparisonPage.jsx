import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Button } from './components/ui/button';
import { RotateCcw } from 'lucide-react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import InteractiveSimulator from './components/InteractiveSimulator.jsx';
import ComparisonView from './components/ComparisonView.jsx';

const ComparisonPage = () => {
  const [processes, setProcesses] = useState([]);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('');
  const [showResults, setShowResults] = useState(false);
  
  const handleRunSimulation = () => {
    setShowResults(true);
  };
  
  const handleReset = () => {
    setProcesses([]);
    setSelectedAlgorithm('');
    setShowResults(false);
  };
  
  return (
    <>
      <Helmet>
        <title>Algorithm Comparison - CPU Scheduling Simulator</title>
        <meta name="description" content="Compare FCFS, SJF, and Round Robin scheduling algorithms side-by-side with the same process set to see performance differences." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{ letterSpacing: '-0.02em' }}>
                Algorithm Comparison
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
                Run the same process set through all three scheduling algorithms simultaneously to compare their performance metrics and visualize the differences.
              </p>
            </div>
            
            <div className="space-y-6">
              <InteractiveSimulator
                processes={processes}
                setProcesses={setProcesses}
                selectedAlgorithm={selectedAlgorithm}
                setSelectedAlgorithm={setSelectedAlgorithm}
                onRunSimulation={handleRunSimulation}
              />
              
              {showResults && (
                <div className="space-y-6">
                  <div className="flex justify-end">
                    <Button onClick={handleReset} variant="outline">
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Reset Comparison
                    </Button>
                  </div>
                  
                  <ComparisonView processes={processes} />
                </div>
              )}
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default ComparisonPage;
