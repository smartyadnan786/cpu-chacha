import React from 'react';
import { Button } from './components/ui/button';
import { FileText } from 'lucide-react';

const ExampleScenarios = ({ onLoadExample }) => {
  const examples = [
    {
      name: 'Example 1: Basic FCFS',
      description: 'Simple scenario with sequential arrivals',
      processes: [
        { processId: 'P1', arrivalTime: 0, burstTime: 8 },
        { processId: 'P2', arrivalTime: 1, burstTime: 4 },
        { processId: 'P3', arrivalTime: 2, burstTime: 2 }
      ]
    },
    {
      name: 'Example 2: SJF Optimization',
      description: 'Demonstrates shortest job first benefits',
      processes: [
        { processId: 'P1', arrivalTime: 0, burstTime: 3 },
        { processId: 'P2', arrivalTime: 1, burstTime: 6 },
        { processId: 'P3', arrivalTime: 2, burstTime: 3 },
        { processId: 'P4', arrivalTime: 3, burstTime: 2 }
      ]
    },
    {
      name: 'Example 3: Round Robin Test',
      description: 'Multiple processes with varying burst times',
      processes: [
        { processId: 'P1', arrivalTime: 0, burstTime: 10 },
        { processId: 'P2', arrivalTime: 1, burstTime: 5 },
        { processId: 'P3', arrivalTime: 2, burstTime: 8 },
        { processId: 'P4', arrivalTime: 3, burstTime: 3 }
      ]
    },
    {
      name: 'Example 4: Mixed Workload',
      description: 'Realistic mix of short and long processes',
      processes: [
        { processId: 'P1', arrivalTime: 0, burstTime: 7 },
        { processId: 'P2', arrivalTime: 2, burstTime: 4 },
        { processId: 'P3', arrivalTime: 4, burstTime: 1 },
        { processId: 'P4', arrivalTime: 5, burstTime: 9 },
        { processId: 'P5', arrivalTime: 6, burstTime: 3 }
      ]
    }
  ];
  
  return (
    <div className="bg-card rounded-xl p-6 border">
      <h3 className="text-xl font-semibold mb-4">Example Scenarios</h3>
      <p className="text-sm text-muted-foreground mb-6">
        Load pre-configured examples to quickly test different scheduling algorithms
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {examples.map((example, index) => (
          <div key={index} className="bg-muted rounded-lg p-4">
            <div className="flex items-start gap-3 mb-3">
              <FileText className="w-5 h-5 text-primary mt-0.5" />
              <div className="flex-1">
                <h4 className="font-semibold text-sm mb-1">{example.name}</h4>
                <p className="text-xs text-muted-foreground mb-3">{example.description}</p>
                <div className="text-xs space-y-1 mb-3">
                  {example.processes.map((p) => (
                    <div key={p.processId} className="flex gap-2">
                      <span className="font-medium">{p.processId}:</span>
                      <span className="text-muted-foreground">
                        AT={p.arrivalTime}, BT={p.burstTime}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <Button
              onClick={() => onLoadExample(example.processes)}
              variant="outline"
              size="sm"
              className="w-full"
            >
              Load Example
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExampleScenarios;
