import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Button } from './components/ui/button';
import { RotateCcw } from 'lucide-react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import InteractiveSimulator from './components/InteractiveSimulator.jsx';
import ExampleScenarios from './components/ExampleScenarios.jsx';
import GanttChart from './components/GanttChart.jsx';
import ResultsTable from './components/ResultsTable.jsx';
import { useFCFSScheduling } from './hooks/useFCFSScheduling';
import { useSJFScheduling } from './hooks/useSJFScheduling';
import { useRoundRobinScheduling } from './hooks/useRoundRobinScheduling';
import { useToast } from './hooks/use-toast';

const SimulatorPage = () => {
  const { toast } = useToast();
  const [processes, setProcesses] = useState([]);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('');
  const [showResults, setShowResults] = useState(false);
  
  const fcfsResults = useFCFSScheduling(showResults && selectedAlgorithm === 'fcfs' ? processes : []);
  const sjfResults = useSJFScheduling(showResults && selectedAlgorithm === 'sjf' ? processes : []);
  const rrResults = useRoundRobinScheduling(showResults && selectedAlgorithm === 'rr' ? processes : [], 4);
  
  const currentResults = 
    selectedAlgorithm === 'fcfs' ? fcfsResults :
    selectedAlgorithm === 'sjf' ? sjfResults :
    selectedAlgorithm === 'rr' ? rrResults :
    { processResults: [], ganttChart: [], averageWaitingTime: 0, averageTurnaroundTime: 0, cpuUtilization: 0, throughput: 0 };
  
  const handleRunSimulation = () => {
    setShowResults(true);
    toast({
      title: "Simulation complete",
      description: `${selectedAlgorithm.toUpperCase()} scheduling results are ready`
    });
  };
  
  const handleReset = () => {
    setProcesses([]);
    setSelectedAlgorithm('');
    setShowResults(false);
  };
  
  const handleLoadExample = (exampleProcesses) => {
    setProcesses(exampleProcesses);
    setShowResults(false);
  };
  
  return (
    <>
      <Helmet>
        <title>Interactive Simulator - CPU Scheduling Algorithms</title>
        <meta name="description" content="Configure custom process sets and run CPU scheduling simulations with FCFS, SJF, and Round Robin algorithms. Visualize results with Gantt charts." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{ letterSpacing: '-0.02em' }}>
                Interactive Simulator
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
                Configure your own process set or load an example scenario, then run simulations to see how different scheduling algorithms handle the workload.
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
              
              <ExampleScenarios onLoadExample={handleLoadExample} />
              
              {showResults && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold">
                      {selectedAlgorithm === 'fcfs' && 'FCFS Results'}
                      {selectedAlgorithm === 'sjf' && 'SJF Results'}
                      {selectedAlgorithm === 'rr' && 'Round Robin Results'}
                    </h2>
                    <Button onClick={handleReset} variant="outline">
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Reset Simulator
                    </Button>
                  </div>
                  
                  <GanttChart
                    ganttChart={currentResults.ganttChart}
                    processResults={currentResults.processResults}
                  />
                  
                  <ResultsTable
                    processResults={currentResults.processResults}
                    averageWaitingTime={currentResults.averageWaitingTime}
                    averageTurnaroundTime={currentResults.averageTurnaroundTime}
                    cpuUtilization={currentResults.cpuUtilization}
                    throughput={currentResults.throughput}
                    ganttChart={currentResults.ganttChart}
                  />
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

export default SimulatorPage;
