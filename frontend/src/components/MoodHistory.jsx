import React from "react";
import { Card, Typography, Box } from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Dot,
  ReferenceLine,
} from "recharts";

// Function to choose color based on mood
const getColor = (mood) => {
  if (mood <= 2) return "#f44336"; // red
  if (mood === 3) return "#ff9800"; // yellow
  return "#4caf50"; // green
};

// Function to calculate average
const calculateAverage = (arr) =>
  arr.length ? arr.reduce((acc, val) => acc + val, 0) / arr.length : 0;

// Function to determine trend
const getTrendArrow = (current, previous) => {
  if (current > previous) return "⬆️"; // improving
  if (current < previous) return "⬇️"; // declining
  return "➡️"; // stable
};

const MoodHistory = ({ journals }) => {
  // Prepare chart data
  const data = journals
    .map((j) => ({
      date: new Date(j.createdAt).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
      }),
      mood: j.mood,
      rawDate: j.createdAt,
    }))
    .reverse();

  // Weekly and monthly average points
  const weeklyMap = {};
  const monthlyMap = {};

  data.forEach((d) => {
    const week = `${new Date(d.rawDate).getFullYear()}-${Math.ceil(
      (new Date(d.rawDate).getDate() + 6) / 7
    )}`;
    if (!weeklyMap[week]) weeklyMap[week] = [];
    weeklyMap[week].push(d.mood);

    const month = `${new Date(d.rawDate).getFullYear()}-${new Date(d.rawDate).getMonth() + 1}`;
    if (!monthlyMap[month]) monthlyMap[month] = [];
    monthlyMap[month].push(d.mood);
  });

  // Attach averages to each data point
  const chartData = data.map((d) => {
    const week = `${new Date(d.rawDate).getFullYear()}-${Math.ceil(
      (new Date(d.rawDate).getDate() + 6) / 7
    )}`;
    const month = `${new Date(d.rawDate).getFullYear()}-${new Date(d.rawDate).getMonth() + 1}`;

    return {
      ...d,
      weekAvg: calculateAverage(weeklyMap[week]),
      monthAvg: calculateAverage(monthlyMap[month]),
    };
  });

  const today = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short" });

  // Determine latest weekly trend
  const weekKeys = Object.keys(weeklyMap).sort();
  const latestWeek = weekKeys[weekKeys.length - 1];
  const previousWeek = weekKeys[weekKeys.length - 2];
  const latestWeekAvg = latestWeek ? calculateAverage(weeklyMap[latestWeek]) : 0;
  const prevWeekAvg = previousWeek ? calculateAverage(weeklyMap[previousWeek]) : latestWeekAvg;
  const trendArrow = getTrendArrow(latestWeekAvg, prevWeekAvg);

  return (
    <Card sx={{ p: 3, borderRadius: 3, boxShadow: 3, mt: 3 }}>
      <Typography variant="h6" gutterBottom>
        📈 Mood History
      </Typography>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={chartData} margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
          <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
          <XAxis dataKey="date" angle={-30} textAnchor="end" height={50} />
          <YAxis domain={[0, 5]} />
          <Tooltip
            formatter={(value) => [`${value} / 5`, "Mood"]}
            labelFormatter={(label) => `Date: ${label}`}
          />

          {/* Highlight current day */}
          {chartData.map((d) =>
            d.date === today ? (
              <ReferenceLine key="today" x={d.date} stroke="#3f51b5" strokeDasharray="3 3" label="Today" />
            ) : null
          )}

          {/* Daily mood line with colored dots */}
          <Line
            type="monotone"
            dataKey="mood"
            stroke="#3f51b5"
            strokeWidth={3}
            dot={(props) => (
              <Dot {...props} r={6} fill={getColor(props.payload.mood)} stroke="#555" />
            )}
            activeDot={{ r: 8 }}
          />

          {/* Weekly average line */}
          <Line
            type="monotone"
            dataKey="weekAvg"
            stroke="#ff9800"
            strokeWidth={2}
            dot={false}
            strokeDasharray="5 5"
          />

          {/* Monthly average line */}
          <Line
            type="monotone"
            dataKey="monthAvg"
            stroke="#4caf50"
            strokeWidth={2}
            dot={false}
            strokeDasharray="3 3"
          />
        </LineChart>
      </ResponsiveContainer>

      {/* Latest averages with trend */}
      {chartData.length > 0 && (
        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Latest Weekly Average: {latestWeekAvg.toFixed(1)} / 5 {trendArrow}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Latest Monthly Average: {chartData[chartData.length - 1].monthAvg.toFixed(1)} / 5
          </Typography>
        </Box>
      )}
    </Card>
  );
};

export default MoodHistory;
