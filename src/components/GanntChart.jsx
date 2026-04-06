import React from 'react';
import { motion } from 'framer-motion';

const GanttChart = ({ ganttChart, processResults }) => {
  if (!ganttChart || ganttChart.length === 0) {
    return (
      <div className="bg-muted rounded-xl p-12 text-center">
        <p className="text-muted-foreground">Run a simulation to see the Gantt chart visualization</p>
      </div>
    );
  }
  
  const maxTime = Math.max(...ganttChart.map(item => item.endTime));
  const processColors = [
    'hsl(var(--process-color-1))',
    'hsl(var(--process-color-2))',
    'hsl(var(--process-color-3))',
    'hsl(var(--process-color-4))',
    'hsl(var(--process-color-5))',
    'hsl(var(--process-color-6))'
  ];
  
  const getProcessColor = (processId) => {
    const index = parseInt(processId.replace('P', '')) - 1;
    return processColors[index % processColors.length];
  };
  
  return (
    <div className="bg-card rounded-xl p-6 border">
      <h3 className="text-xl font-semibold mb-6">Gantt Chart Visualization</h3>
      
      <div className="overflow-x-auto">
        <div className="min-w-[600px]">
          <div className="flex items-center mb-2">
            <div className="w-16 text-sm font-medium text-muted-foreground">Process</div>
            <div className="flex-1 relative h-12 bg-muted rounded-lg">
              {ganttChart.map((item, index) => {
                const leftPercent = (item.startTime / maxTime) * 100;
                const widthPercent = (item.duration / maxTime) * 100;
                
                return (
                  <motion.div
                    key={`${item.processId}-${index}`}
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="absolute top-1 bottom-1 rounded flex items-center justify-center text-white font-medium text-sm"
                    style={{
                      left: `${leftPercent}%`,
                      width: `${widthPercent}%`,
                      backgroundColor: getProcessColor(item.processId),
                      transformOrigin: 'left'
                    }}
                  >
                    {item.processId}
                  </motion.div>
                );
              })}
            </div>
          </div>
          
          <div className="flex items-center">
            <div className="w-16"></div>
            <div className="flex-1 flex justify-between text-xs text-muted-foreground mt-1">
              {Array.from({ length: maxTime + 1 }, (_, i) => i).map((time) => (
                <span key={time} className="w-8 text-center">{time}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-6 flex flex-wrap gap-3">
        {processResults && processResults.map((process, index) => (
          <div key={process.processId} className="flex items-center gap-2">
            <div
              className="w-4 h-4 rounded"
              style={{ backgroundColor: getProcessColor(process.processId) }}
            ></div>
            <span className="text-sm font-medium">{process.processId}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GanttChart;
