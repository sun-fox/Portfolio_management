import React from "react";
import "../css/styles.css";

const monthNames = [
  "Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec"
];

// Define the types for props
export interface MonthlyReturns {
  [year: string]: (number | null | undefined)[];
}

export interface AnnualReturns {
  [year: string]: number | null | undefined;
}

interface ReturnsTableProps {
  monthlyReturns: MonthlyReturns;
  annualReturns: AnnualReturns;
}

const ReturnsTable: React.FC<ReturnsTableProps> = ({ monthlyReturns, annualReturns }) => {
  console.log("Hello:",annualReturns, monthlyReturns)
  const years = Object.keys(monthlyReturns).sort((a, b) => Number(b) - Number(a));
  if (!years.length) return null;

  return (
    <table className="returnsTable">
      <thead>
        <tr>
          <th>Year</th>
          {monthNames.map((m) => (
            <th key={m}>{m}</th>
          ))}
          <th>Annual Return (%)</th>
        </tr>
      </thead>
      <tbody>
        {years.map((year) => (
          <tr key={year}>
            <td>{year}</td>
            {monthNames.map((m, idx) => {
              const v = monthlyReturns[year]?.[idx];
              const color = typeof v === "number" && v < 0 ? "red" : "green";
              return (
                <td key={m} style={{ color }}>
                  {v != null ? v.toFixed(2) : "-"}
                </td>
              );
            })}
            <td style={{ color: (annualReturns[year] ?? 0) < 0 ? "red" : "green" }}>
              {annualReturns[year] != null ? annualReturns[year]!.toFixed(2) : "-"}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ReturnsTable;
