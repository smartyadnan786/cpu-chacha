import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Cpu, Timer, Activity, Layers } from 'lucide-react';

const MetricCard = ({ icon: Icon, label, value, unit, color, bg, border }) => (
  <div className={`rounded-xl p-5 border flex items-start gap-4 ${bg} ${border}`}>
    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${color.replace('text-', 'bg-').replace(')', '/15)').replace('hsl', 'hsl')}`}
         style={{ background: 'color-mix(in srgb, currentColor 15%, transparent)' }}>
      <Icon className={`w-5 h-5 ${color}`} />
    </div>
    <div>
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">{label}</p>
      <p className={`text-2xl font-bold tabular-nums ${color}`}>{value}<span className="text-sm font-normal text-muted-foreground ml-1">{unit}</span></p>
    </div>
  </div>
);

const CPUPerformanceGraph = ({ processResults, ganttChart }) => {
  if (!ganttChart || ganttChart.length === 0) return null;

  const maxTime = Math.max(...ganttChart.map(item => item.endTime));
  const svgWidth = 700;
  const svgHeight = 120;
  const paddingX = 40;
  const paddingY = 20;
  const chartW = svgWidth - paddingX * 2;
  const chartH = svgHeight - paddingY * 2;

  const processColors = [
    '#6366f1', '#22d3ee', '#f59e0b', '#10b981', '#f43f5e', '#a855f7'
  ];

  const getColor = (processId) => {
    const idx = parseInt(processId.replace('P', '')) - 1;
    return processColors[idx % processColors.length];
  };

  const xScale = (t) => paddingX + (t / maxTime) * chartW;

  // Timeline ticks
  const tickCount = Math.min(maxTime, 20);
  const tickStep = Math.ceil(maxTime / tickCount);
  const ticks = [];
  for (let t = 0; t <= maxTime; t += tickStep) ticks.push(t);
  if (ticks[ticks.length - 1] !== maxTime) ticks.push(maxTime);

  // Idle periods
  const idleSegments = [];
  let prev = ganttChart[0].startTime;
  ganttChart.forEach(item => {
    if (item.startTime > prev) idleSegments.push({ start: prev, end: item.startTime });
    prev = item.endTime;
  });

  return (
    <div className="bg-card rounded-xl border p-6">
      <div className="flex items-center gap-2 mb-5">
        <Cpu className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold">CPU Performance Timeline</h3>
        <span className="ml-auto text-xs text-muted-foreground">Total span: {maxTime} ms</span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full"
          style={{ minWidth: '400px', height: '120px' }}
          role="img"
          aria-label="CPU Performance Timeline"
        >
          {/* Background grid */}
          {ticks.map(t => (
            <line key={t}
              x1={xScale(t)} y1={paddingY} x2={xScale(t)} y2={paddingY + chartH}
              stroke="currentColor" strokeOpacity="0.06" strokeWidth="1"
            />
          ))}

          {/* Idle segments */}
          {idleSegments.map((seg, i) => (
            <rect key={i}
              x={xScale(seg.start)} y={paddingY}
              width={xScale(seg.end) - xScale(seg.start)} height={chartH}
              fill="currentColor" fillOpacity="0.04"
              rx="2"
            />
          ))}

          {/* Process bars */}
          {ganttChart.map((item, i) => {
            const x = xScale(item.startTime);
            const w = xScale(item.endTime) - xScale(item.startTime);
            const color = getColor(item.processId);
            return (
              <g key={`${item.processId}-${i}`}>
                <rect
                  x={x + 1} y={paddingY + 4}
                  width={Math.max(w - 2, 1)} height={chartH - 8}
                  fill={color} rx="4" opacity="0.9"
                />
                {w > 24 && (
                  <text
                    x={x + w / 2} y={paddingY + chartH / 2 + 5}
                    textAnchor="middle" fill="white"
                    fontSize="11" fontWeight="600"
                  >
                    {item.processId}
                  </text>
                )}
              </g>
            );
          })}

          {/* X-axis baseline */}
          <line
            x1={paddingX} y1={paddingY + chartH}
            x2={svgWidth - paddingX} y2={paddingY + chartH}
            stroke="currentColor" strokeOpacity="0.2" strokeWidth="1"
          />

          {/* Time labels */}
          {ticks.map(t => (
            <text key={t}
              x={xScale(t)} y={svgHeight - 4}
              textAnchor="middle" fontSize="9"
              fill="currentColor" fillOpacity="0.5"
            >
              {t}
            </text>
          ))}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mt-4">
        {processResults && processResults.map((p) => (
          <div key={p.processId} className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm inline-block" style={{ backgroundColor: getColor(p.processId) }} />
            <span className="text-xs text-muted-foreground font-medium">{p.processId}</span>
          </div>
        ))}
        {idleSegments.length > 0 && (
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm inline-block bg-muted border" />
            <span className="text-xs text-muted-foreground font-medium">Idle</span>
          </div>
        )}
      </div>
    </div>
  );
};

const ResultsTable = ({
  processResults,
  averageWaitingTime,
  averageTurnaroundTime,
  cpuUtilization = 0,
  throughput = 0,
  ganttChart = []
}) => {
  if (!processResults || processResults.length === 0) {
    return (
      <div className="bg-muted rounded-xl p-12 text-center">
        <p className="text-muted-foreground">Run a simulation to see detailed results</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard
          icon={Timer}
          label="Avg Waiting Time"
          value={averageWaitingTime.toFixed(2)}
          unit="ms"
          color="text-primary"
          bg="bg-primary/5"
          border="border-primary/20"
        />
        <MetricCard
          icon={Activity}
          label="Avg Turnaround Time"
          value={averageTurnaroundTime.toFixed(2)}
          unit="ms"
          color="text-secondary"
          bg="bg-secondary/5"
          border="border-secondary/20"
        />
        <MetricCard
          icon={Cpu}
          label="CPU Utilization"
          value={cpuUtilization.toFixed(1)}
          unit="%"
          color="text-emerald-500"
          bg="bg-emerald-500/5"
          border="border-emerald-500/20"
        />
        <MetricCard
          icon={Layers}
          label="Throughput"
          value={throughput.toFixed(3)}
          unit="proc/ms"
          color="text-amber-500"
          bg="bg-amber-500/5"
          border="border-amber-500/20"
        />
      </div>

      {/* CPU Performance Graph */}
      <CPUPerformanceGraph processResults={processResults} ganttChart={ganttChart} />

      {/* Process Details Table */}
      <div className="bg-card rounded-xl p-6 border">
        <h3 className="text-lg font-semibold mb-5">Process Details</h3>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Process</TableHead>
                <TableHead className="text-right">Arrival</TableHead>
                <TableHead className="text-right">Burst</TableHead>
                <TableHead className="text-right">Completion</TableHead>
                <TableHead className="text-right">Turnaround</TableHead>
                <TableHead className="text-right">Waiting</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {processResults.map((process) => (
                <TableRow key={process.processId}>
                  <TableCell className="font-semibold">{process.processId}</TableCell>
                  <TableCell className="text-right tabular-nums">{process.arrivalTime}</TableCell>
                  <TableCell className="text-right tabular-nums">{process.burstTime}</TableCell>
                  <TableCell className="text-right tabular-nums">{process.completionTime}</TableCell>
                  <TableCell className="text-right tabular-nums text-secondary font-medium">{process.turnaroundTime}</TableCell>
                  <TableCell className="text-right tabular-nums text-primary font-medium">{process.waitingTime}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default ResultsTable;
