import React from "react";
import "../css/styles.css";
const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const ReturnsTable: React.FC<{ monthlyReturns: any; annualReturns: any }> = ({ monthlyReturns, annualReturns }) => {
  const years = Object.keys(monthlyReturns).sort((a,b)=>Number(b)-Number(a));
  if (!years.length) return null;
  return (
    <table className="returnsTable">
      <thead>
        <tr>
          <th>Year</th>
          {monthNames.map(m => <th key={m}>{m}</th>)}
          <th>Annual Return (%)</th>
        </tr>
      </thead>
      <tbody>
        {years.map(year => (
          <tr key={year}>
            <td>{year}</td>
            {monthNames.map((m, idx) => {
              const v = monthlyReturns[year][idx];
              const color = typeof v === "number" && v < 0 ? 'red' : 'green';
              return <td key={m} style={{ color }}>{v != null ? v.toFixed(2) : "-"}</td>;
            })}
            <td style={{ color: annualReturns[year] < 0 ? 'red' : 'green' }}>{annualReturns[year] != null ? annualReturns[year].toFixed(2) : "-"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
export default ReturnsTable;
