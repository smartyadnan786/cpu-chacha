import { useMemo } from 'react';

export function useFCFSScheduling(processes) {
  return useMemo(() => {
    if (!processes || processes.length === 0) {
      return {
        processResults: [],
        ganttChart: [],
        averageWaitingTime: 0,
        averageTurnaroundTime: 0
      };
    }

    const sortedProcesses = [...processes].sort((a, b) => a.arrivalTime - b.arrivalTime);
    
    let currentTime = 0;
    const results = [];
    const ganttChart = [];
    
    sortedProcesses.forEach((process) => {
      if (currentTime < process.arrivalTime) {
        currentTime = process.arrivalTime;
      }
      
      const startTime = currentTime;
      const completionTime = currentTime + process.burstTime;
      const turnaroundTime = completionTime - process.arrivalTime;
      const waitingTime = turnaroundTime - process.burstTime;
      
      results.push({
        processId: process.processId,
        arrivalTime: process.arrivalTime,
        burstTime: process.burstTime,
        completionTime,
        turnaroundTime,
        waitingTime
      });
      
      ganttChart.push({
        processId: process.processId,
        startTime,
        endTime: completionTime,
        duration: process.burstTime
      });
      
      currentTime = completionTime;
    });
    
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
