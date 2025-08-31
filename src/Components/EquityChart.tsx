import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Legend } from "recharts";
type Row = { date: string; nav?: number };
const EquityChart: React.FC<{ data: Row[] }> = ({ data }) => {
  if (!data || data.length === 0) return <p>No data available</p>;
  return (
    <div className="chart-container">
      <h2>Equity Curve (NAV)</h2>
      <div style={{ width: "100%", height: 360 }}>
        <ResponsiveContainer>
          <LineChart data={data} margin={{top:10,right:20,bottom:20,left:0}}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tick={{fontSize:12}} minTickGap={24} />
            <YAxis tick={{fontSize:12}} />
            <Tooltip />
            <Legend />
            <Line dataKey="nav" name="NAV" stroke="#7c3aed" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
export default EquityChart;
