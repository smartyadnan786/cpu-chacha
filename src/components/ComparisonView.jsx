import React from 'react';
import { useFCFSScheduling } from './hooks/useFCFSScheduling';
import { useSJFScheduling } from './hooks/useSJFScheduling';
import { useRoundRobinScheduling } from './hooks/useRoundRobinScheduling';
import GanttChart from './GanttChart.jsx';
import ResultsTable from './ResultsTable.jsx';
import { Trophy } from 'lucide-react';

const ComparisonView = ({ processes }) => {
  const fcfsResults = useFCFSScheduling(processes);
  const sjfResults = useSJFScheduling(processes);
  const rrResults = useRoundRobinScheduling(processes, 4);
  
  if (!processes || processes.length === 0) {
    return (
      <div className="bg-muted rounded-xl p-12 text-center">
        <p className="text-muted-foreground">Add processes to see algorithm comparison</p>
      </div>
    );
  }
  
  const algorithms = [
    { name: 'FCFS', results: fcfsResults },
    { name: 'SJF', results: sjfResults },
    { name: 'Round Robin', results: rrResults }
  ];
  
  const bestWaitingTime = Math.min(
    fcfsResults.averageWaitingTime,
    sjfResults.averageWaitingTime,
    rrResults.averageWaitingTime
  );
  
  const bestTurnaroundTime = Math.min(
    fcfsResults.averageTurnaroundTime,
    sjfResults.averageTurnaroundTime,
    rrResults.averageTurnaroundTime
  );
  
  return (
    <div className="space-y-8">
      {algorithms.map((algo) => (
        <div key={algo.name} className="space-y-4">
          <div className="flex items-center gap-3">
            <h3 className="text-2xl font-bold">{algo.name}</h3>
            {algo.results.averageWaitingTime === bestWaitingTime && (
              <div className="flex items-center gap-1 bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium">
                <Trophy className="w-4 h-4" />
                Best Waiting Time
              </div>
            )}
            {algo.results.averageTurnaroundTime === bestTurnaroundTime && (
              <div className="flex items-center gap-1 bg-secondary/10 text-secondary px-3 py-1 rounded-full text-sm font-medium">
                <Trophy className="w-4 h-4" />
                Best Turnaround Time
              </div>
            )}
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GanttChart
              ganttChart={algo.results.ganttChart}
              processResults={algo.results.processResults}
            />
            <ResultsTable
              processResults={algo.results.processResults}
              averageWaitingTime={algo.results.averageWaitingTime}
              averageTurnaroundTime={algo.results.averageTurnaroundTime}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ComparisonView;
