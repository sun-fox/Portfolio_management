import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom"; // <-- ADD THIS
import ReturnsTable from "../Components/ReturnsTable";
import EquityChart from "../Components/EquityChart";
import DrawdownChart from "../Components/DrawDownChart";
import "../css/styles.css";
import { navData } from "../staticdata";

// type NavData = { date: string; nav: number };
type MonthlyReturns = { [year: string]: (number | null)[] };
type AnnualReturns = { [year: string]: number };

const sidebarLinks = [
  "Home",
  "Portfolios",
  "Experimentals",
  "Slack Archives",
  "Refer a friend",
  "Gift a subscription",
  "Account",
];

// const navData: NavData[] = [
//   { date: "2024-04-24", nav: 658.122 },
//   { date: "2024-04-23", nav: 652.321 },
//   { date: "2024-04-22", nav: 649.7063 },
//   { date: "2024-04-19", nav: 641.6291 },
//   { date: "2024-04-18", nav: 641.9648 },
//   { date: "2024-04-16", nav: 643.7749 },
//   { date: "2024-04-15", nav: 642.0101 },
//   { date: "2024-04-12", nav: 650.7151 },
//   { date: "2024-04-10", nav: 654.1684 },
//   { date: "2024-04-09", nav: 649.8691 },
//   // ... Paste the entire full dataset here as shown in the previous extraction (keep order oldest to newest)
//   { date: "2015-05-25", nav: 122.1193 },
// ];

const Portfolio: React.FC = () => {
  const [fromDate, setFromDate] = useState("2019-01-01");
  const [toDate, setToDate] = useState("2024-04-24");

  const filteredRows = useMemo(
    () =>
      navData.filter(({ date }) => {
        const d = new Date(date);
        return d >= new Date(fromDate) && d <= new Date(toDate);
      }),
    [fromDate, toDate]
  );

  const monthlyReturns: MonthlyReturns = useMemo(() => {
    const byYearMonth: Record<
      number,
      Record<number, { firstNav: number; lastNav: number; firstDate: Date; lastDate: Date }>
    > = {};
    filteredRows.forEach(({ date, nav }) => {
      const d = new Date(date),
        y = d.getFullYear(),
        m = d.getMonth();
      if (!byYearMonth[y]) byYearMonth[y] = {};
      if (!byYearMonth[y][m])
        byYearMonth[y][m] = { firstDate: d, lastDate: d, firstNav: nav, lastNav: nav };
      else {
        if (d < byYearMonth[y][m].firstDate) {
          byYearMonth[y][m].firstDate = d;
          byYearMonth[y][m].firstNav = nav;
        }
        if (d > byYearMonth[y][m].lastDate) {
          byYearMonth[y][m].lastDate = d;
          byYearMonth[y][m].lastNav = nav;
        }
      }
    });
    const result: MonthlyReturns = {};
    Object.keys(byYearMonth).forEach((y) => {
      result[y] = [];
      for (let m = 0; m < 12; m++) {
        if (byYearMonth[+y][m]) {
          const { firstNav, lastNav } = byYearMonth[+y][m];
          result[y][m] = +(((lastNav - firstNav) / firstNav) * 100).toFixed(2);
        } else {
          result[y][m] = null;
        }
      }
    });
    return result;
  }, [filteredRows]);

  const annualReturns: AnnualReturns = useMemo(() => {
    const byYear: Record<
      number,
      { firstDate: Date; firstNav: number; lastDate: Date; lastNav: number }
    > = {};
    filteredRows.forEach(({ date, nav }) => {
      const d = new Date(date),
        y = d.getFullYear();
      if (!byYear[y]) byYear[y] = { firstDate: d, lastDate: d, firstNav: nav, lastNav: nav };
      if (d < byYear[y].firstDate) {
        byYear[y].firstDate = d;
        byYear[y].firstNav = nav;
      }
      if (d > byYear[y].lastDate) {
        byYear[y].lastDate = d;
        byYear[y].lastNav = nav;
      }
    });
    const result: AnnualReturns = {};
    Object.keys(byYear).forEach((y) => {
      const { firstNav, lastNav } = byYear[+y];
      result[y] = +(((lastNav - firstNav) / firstNav) * 100).toFixed(2);
    });
    return result;
  }, [filteredRows]);

  const drawdownSeries = useMemo(() => {
    let peak = -Infinity;
    const out: { date: string; drawdown: number }[] = [];
    for (const { date, nav } of navData) {
      if (nav > peak) peak = nav;
      const dd = peak > 0 ? ((nav - peak) / peak) * 100 : 0;
      out.push({ date, drawdown: +dd.toFixed(2) });
    }
    return out;
  }, []);

  return (
    <div className="portfolioPage">
      <aside className="sidebar">
        <div className="sidebarHeader">
          C.<span style={{ color: "green" }}>capitalmind</span> <span style={{ color: "lightgreen" }}>premium</span>
        </div>
        <ul className="sidebarLinks">
          {sidebarLinks.map((l) => (
            <li key={l} className="sidebarLink">
              {l === "Home" ? <Link to="/">{l}</Link> : l}
            </li>
          ))}
        </ul>
      </aside>
      <main className="portfolioMain">
        <h1 className="pageTitle">Trailing Returns</h1>
        <div className="dateFilter">
          <label>
            From date:
            <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
          </label>
          <label>
            To date:
            <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
          </label>
        </div>
        <ReturnsTable monthlyReturns={monthlyReturns} annualReturns={annualReturns} />
        <div className="chartsContainer">
          <EquityChart data={filteredRows} />
          <DrawdownChart data={drawdownSeries} />
        </div>
      </main>
    </div>
  );
};

export default Portfolio;
