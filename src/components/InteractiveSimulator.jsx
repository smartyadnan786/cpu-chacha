import React, { useState } from 'react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { Plus, Trash2, Play } from 'lucide-react';
import { useToast } from './hooks/use-toast';

const InteractiveSimulator = ({ processes, setProcesses, selectedAlgorithm, setSelectedAlgorithm, onRunSimulation }) => {
  const { toast } = useToast();
  const [newProcess, setNewProcess] = useState({
    processId: '',
    arrivalTime: '',
    burstTime: ''
  });
  
  const handleAddProcess = () => {
    if (!newProcess.processId || !newProcess.arrivalTime || !newProcess.burstTime) {
      toast({
        title: "Missing information",
        description: "Please fill in all process fields",
        variant: "destructive"
      });
      return;
    }
    
    if (processes.some(p => p.processId === newProcess.processId)) {
      toast({
        title: "Duplicate process ID",
        description: "Process ID must be unique",
        variant: "destructive"
      });
      return;
    }
    
    setProcesses([
      ...processes,
      {
        processId: newProcess.processId,
        arrivalTime: parseInt(newProcess.arrivalTime),
        burstTime: parseInt(newProcess.burstTime)
      }
    ]);
    
    setNewProcess({ processId: '', arrivalTime: '', burstTime: '' });
    
    toast({
      title: "Process added",
      description: `${newProcess.processId} has been added to the queue`
    });
  };
  
  const handleRemoveProcess = (processId) => {
    setProcesses(processes.filter(p => p.processId !== processId));
    toast({
      title: "Process removed",
      description: `${processId} has been removed from the queue`
    });
  };
  
  const handleRunSimulation = () => {
    if (processes.length === 0) {
      toast({
        title: "No processes",
        description: "Add at least one process to run the simulation",
        variant: "destructive"
      });
      return;
    }
    
    if (!selectedAlgorithm) {
      toast({
        title: "No algorithm selected",
        description: "Please select a scheduling algorithm",
        variant: "destructive"
      });
      return;
    }
    
    onRunSimulation();
  };
  
  return (
    <div className="bg-card rounded-xl p-6 border">
      <h3 className="text-xl font-semibold mb-6">Process Configuration</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div>
          <Label htmlFor="processId" className="text-sm font-medium mb-2 block">
            Process ID
          </Label>
          <Input
            id="processId"
            placeholder="P1"
            value={newProcess.processId}
            onChange={(e) => setNewProcess({ ...newProcess, processId: e.target.value })}
            className="text-gray-900"
          />
        </div>
        
        <div>
          <Label htmlFor="arrivalTime" className="text-sm font-medium mb-2 block">
            Arrival Time
          </Label>
          <Input
            id="arrivalTime"
            type="number"
            min="0"
            placeholder="0"
            value={newProcess.arrivalTime}
            onChange={(e) => setNewProcess({ ...newProcess, arrivalTime: e.target.value })}
            className="text-gray-900"
          />
        </div>
        
        <div>
          <Label htmlFor="burstTime" className="text-sm font-medium mb-2 block">
            Burst Time
          </Label>
          <Input
            id="burstTime"
            type="number"
            min="1"
            placeholder="5"
            value={newProcess.burstTime}
            onChange={(e) => setNewProcess({ ...newProcess, burstTime: e.target.value })}
            className="text-gray-900"
          />
        </div>
        
        <div className="flex items-end">
          <Button onClick={handleAddProcess} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Process
          </Button>
        </div>
      </div>
      
      {processes.length > 0 && (
        <div className="mb-6">
          <h4 className="text-sm font-semibold mb-3">Current Processes</h4>
          <div className="space-y-2">
            {processes.map((process) => (
              <div
                key={process.processId}
                className="flex items-center justify-between bg-muted rounded-lg p-3"
              >
                <div className="flex gap-6 text-sm">
                  <span className="font-medium">{process.processId}</span>
                  <span className="text-muted-foreground">
                    Arrival: {process.arrivalTime}
                  </span>
                  <span className="text-muted-foreground">
                    Burst: {process.burstTime}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemoveProcess(process.processId)}
                >
                  <Trash2 className="w-4 h-4 text-destructive" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="algorithm" className="text-sm font-medium mb-2 block">
            Scheduling Algorithm
          </Label>
          <Select value={selectedAlgorithm} onValueChange={setSelectedAlgorithm}>
            <SelectTrigger id="algorithm">
              <SelectValue placeholder="Select algorithm" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fcfs">First Come First Serve (FCFS)</SelectItem>
              <SelectItem value="sjf">Shortest Job First (SJF)</SelectItem>
              <SelectItem value="rr">Round Robin (RR)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-end">
          <Button onClick={handleRunSimulation} className="w-full bg-primary">
            <Play className="w-4 h-4 mr-2" />
            Run Simulation
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InteractiveSimulator;
