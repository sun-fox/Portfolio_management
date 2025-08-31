import React from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
const DrawdownChart: React.FC<{ data: { date: string; drawdown: number }[] }> = ({ data }) => {
  if (!data || data.length === 0) return <p>No drawdown data</p>;
  return (
    <div className="chart-container">
      <h2>Drawdown (%)</h2>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <AreaChart data={data} margin={{top:10,right:20,bottom:20,left:0}}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tick={{fontSize:12}} minTickGap={24}/>
            <YAxis tick={{fontSize:12}} />
            <Tooltip />
            <Area dataKey="drawdown" name="Drawdown" stroke="#dc2626" fill="#fecaca" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
export default DrawdownChart;
