import React from "react";

export default function Stations() {
  // --------------------
  // Data inside the file
  // --------------------
  const stations = [
    { id: 1, name: "A1", line: "Red" },
    { id: 2, name: "A2", line: "Red" },
    { id: 3, name: "A3", line: "Red" },

    { id: 4, name: "B1", line: "Blue" },
    { id: 5, name: "B2", line: "Blue" },
    { id: 6, name: "B3", line: "Blue" },

    { id: 7, name: "C1", line: "Green" },
    { id: 8, name: "C2", line: "Green" },
    { id: 9, name: "C3", line: "Green" }
  ];

  // Line colors
  const getLineColor = (line) => {
    if (line === "Red") return "crimson";
    if (line === "Blue") return "#2980b9";
    if (line === "Green") return "#27ae60";
    return "grey";
  };

  const card = {
    padding: "10px",
    marginBottom: "10px",
    background: "white",
    borderRadius: "6px",
    boxShadow: "0 0 5px #ccc",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  };

  const colorDot = (line) => ({
    width: "15px",
    height: "15px",
    borderRadius: "50%",
    background: getLineColor(line),
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Stations</h2>

      {stations.map((s) => (
        <div key={s.id} style={card}>
          <span>{s.name} — {s.line}</span>
          <span style={colorDot(s.line)}></span>
        </div>
      ))}
    </div>
  );
}
