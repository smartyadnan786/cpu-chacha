import { useMemo } from 'react';

export function useSJFScheduling(processes) {
  return useMemo(() => {
    if (!processes || processes.length === 0) {
      return {
        processResults: [],
        ganttChart: [],
        averageWaitingTime: 0,
        averageTurnaroundTime: 0
      };
    }

    const processesCopy = processes.map(p => ({ ...p, completed: false }));
    let currentTime = 0;
    const results = [];
    const ganttChart = [];
    
    while (results.length < processes.length) {
      const availableProcesses = processesCopy.filter(
        p => !p.completed && p.arrivalTime <= currentTime
      );
      
      if (availableProcesses.length === 0) {
        const nextProcess = processesCopy
          .filter(p => !p.completed)
          .sort((a, b) => a.arrivalTime - b.arrivalTime)[0];
        currentTime = nextProcess.arrivalTime;
        continue;
      }
      
      const shortestJob = availableProcesses.sort((a, b) => a.burstTime - b.burstTime)[0];
      
      const startTime = currentTime;
      const completionTime = currentTime + shortestJob.burstTime;
      const turnaroundTime = completionTime - shortestJob.arrivalTime;
      const waitingTime = turnaroundTime - shortestJob.burstTime;
      
      results.push({
        processId: shortestJob.processId,
        arrivalTime: shortestJob.arrivalTime,
        burstTime: shortestJob.burstTime,
        completionTime,
        turnaroundTime,
        waitingTime
      });
      
      ganttChart.push({
        processId: shortestJob.processId,
        startTime,
        endTime: completionTime,
        duration: shortestJob.burstTime
      });
      
      shortestJob.completed = true;
      currentTime = completionTime;
    }
    
    const totalWaitingTime = results.reduce((sum, p) => sum + p.waitingTime, 0);
    const totalTurnaroundTime = results.reduce((sum, p) => sum + p.turnaroundTime, 0);
    const totalBurstTime = results.reduce((sum, p) => sum + p.burstTime, 0);
    const firstArrival = Math.min(...results.map(p => p.arrivalTime));
    const lastCompletion = Math.max(...results.map(p => p.completionTime));
    const totalSpan = lastCompletion - firstArrival;
    const cpuUtilization = totalSpan > 0 ? (totalBurstTime / totalSpan) * 100 : 100;
    const throughput = totalSpan > 0 ? results.length / totalSpan : 0;

    return {
      processResults: results,
      ganttChart,
      averageWaitingTime: totalWaitingTime / results.length,
      averageTurnaroundTime: totalTurnaroundTime / results.length,
      cpuUtilization,
      throughput
    };
  }, [processes]);
}
