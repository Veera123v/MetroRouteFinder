import React from "react";

export default function Lines() {

  // ----------------------------
  // Metro Lines Data inside file
  // ----------------------------
  const lines = [
    {
      name: "Red",
      stations: ["A1", "A2", "A3"]
    },
    {
      name: "Blue",
      stations: ["B1", "B2", "B3"]
    },
    {
      name: "Green",
      stations: ["C1", "C2", "C3"]
    }
  ];

  // Line colors
  const getLineColor = (line) => {
    if (line === "Red") return "crimson";
    if (line === "Blue") return "#2980b9";
    if (line === "Green") return "#27ae60";
    return "black";
  };

  const box = {
    background: "white",
    padding: "15px",
    marginBottom: "15px",
    borderRadius: "8px",
    boxShadow: "0 0 8px #ddd",
  };

  const title = (line) => ({
    fontSize: "20px",
    fontWeight: "bold",
    marginBottom: "10px",
    color: getLineColor(line),
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Metro Lines</h2>

      {lines.map((l) => (
        <div key={l.name} style={box}>
          <div style={title(l.name)}>{l.name} Line</div>

          {l.stations.map((st) => (
            <span
              key={st}
              style={{
                display: "inline-block",
                padding: "6px 10px",
                background: getLineColor(l.name),
                color: "white",
                borderRadius: "5px",
                margin: "4px",
                fontWeight: "bold",
              }}
            >
              {st}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
