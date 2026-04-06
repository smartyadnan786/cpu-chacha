import { useMemo } from 'react';

export function useRoundRobinScheduling(processes, timeQuantum = 4) {
  return useMemo(() => {
    if (!processes || processes.length === 0) {
      return {
        processResults: [],
        ganttChart: [],
        averageWaitingTime: 0,
        averageTurnaroundTime: 0
      };
    }

    const processesCopy = processes.map(p => ({
      ...p,
      remainingTime: p.burstTime,
      completionTime: 0
    }));
    
    const queue = [];
    const ganttChart = [];
    let currentTime = 0;
    let completed = 0;
    
    processesCopy.sort((a, b) => a.arrivalTime - b.arrivalTime);
    
    let index = 0;
    if (processesCopy[0].arrivalTime === 0) {
      queue.push(processesCopy[0]);
      index = 1;
    }
    
    while (completed < processes.length) {
      if (queue.length === 0) {
        if (index < processesCopy.length) {
          currentTime = processesCopy[index].arrivalTime;
          queue.push(processesCopy[index]);
          index++;
        }
        continue;
      }
      
      const currentProcess = queue.shift();
      const startTime = currentTime;
      const executeTime = Math.min(currentProcess.remainingTime, timeQuantum);
      
      currentTime += executeTime;
      currentProcess.remainingTime -= executeTime;
      
      ganttChart.push({
        processId: currentProcess.processId,
        startTime,
        endTime: currentTime,
        duration: executeTime
      });
      
      while (index < processesCopy.length && processesCopy[index].arrivalTime <= currentTime) {
        queue.push(processesCopy[index]);
        index++;
      }
      
      if (currentProcess.remainingTime > 0) {
        queue.push(currentProcess);
      } else {
        currentProcess.completionTime = currentTime;
        completed++;
      }
    }
    
    const results = processesCopy.map(p => {
      const turnaroundTime = p.completionTime - p.arrivalTime;
      const waitingTime = turnaroundTime - p.burstTime;
      
      return {
        processId: p.processId,
        arrivalTime: p.arrivalTime,
        burstTime: p.burstTime,
        completionTime: p.completionTime,
        turnaroundTime,
        waitingTime
      };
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
  }, [processes, timeQuantum]);
}
