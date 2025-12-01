import React, { useState } from "react";

export default function RouteFinder() {

  // ----------------------------
  // Station Data (inside file)
  // ----------------------------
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

  // ----------------------------
  // Graph connections (local BFS)
  // ----------------------------
  const graph = {
    A1: ["A2"],
    A2: ["A1", "A3"],
    A3: ["A2", "B2"],

    B1: ["B2"],
    B2: ["B1", "B3", "A3"],
    B3: ["B2", "C2"],

    C1: ["C2"],
    C2: ["C1", "C3", "B3"],
    C3: ["C2"],
  };

  // ----------------------------
  // Local BFS shortest path
  // ----------------------------
  function shortestPath(start, end) {
    let queue = [[start]];
    let visited = new Set();

    while (queue.length) {
      let path = queue.shift();
      let node = path[path.length - 1];

      if (node === end) return path;

      if (!visited.has(node)) {
        visited.add(node);

        for (let neighbor of graph[node] || []) {
          queue.push([...path, neighbor]);
        }
      }
    }
    return null;
  }

  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [result, setResult] = useState(null);

  // ----------------------------
  // Find Route (Offline)
  // ----------------------------
  const findRoute = () => {
    if (!source || !destination) return;

    let path = shortestPath(source, destination);

    if (!path) {
      setResult({ error: "No route found" });
      return;
    }

    // Convert names → station objects
    let routeDetails = path.map((name) =>
      stations.find((s) => s.name === name)
    );

    // Count interchanges
    let interchanges = 0;
    for (let i = 1; i < routeDetails.length; i++) {
      if (routeDetails[i].line !== routeDetails[i - 1].line) {
        interchanges++;
      }
    }

    // Fare calculation
    let totalStations = path.length - 1;
    let fare = 10 + Math.max(0, totalStations - 2) * 5 + interchanges * 2;
    if (fare > 60) fare = 60;

    setResult({
      routeDetails,
      totalStations,
      interchanges,
      fare,
    });
  };

  // ----------------------------
  // Metro colors
  // ----------------------------
  const getLineColor = (line) => {
    if (line === "Red") return "crimson";
    if (line === "Blue") return "#2980b9";
    if (line === "Green") return "#27ae60";
    return "black";
  };

  const stationTag = (name, line) => ({
    display: "inline-block",
    padding: "6px 10px",
    margin: "4px",
    background: getLineColor(line),
    color: "white",
    borderRadius: "6px",
    fontWeight: "bold",
  });

  // ----------------------------
  // UI Styles
  // ----------------------------
  const container = {
    width: "420px",
    margin: "40px auto",
    padding: "25px",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
    textAlign: "center",
  };

  const selectBox = {
    width: "100%",
    padding: "12px",
    marginTop: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "16px",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    marginTop: "18px",
    background: "#0a3d62",
    color: "white",
    fontSize: "17px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  };

  const resultBox = {
    marginTop: "22px",
    padding: "15px",
    background: "#f1f2f6",
    borderRadius: "8px",
    textAlign: "left",
  };

  return (
    <div style={container}>
      <h2 style={{ marginBottom: "20px" }}>Metro Route Finder</h2>

      <select style={selectBox} onChange={(e) => setSource(e.target.value)}>
        <option>Select Source</option>
        {stations.map((s) => (
          <option key={s.id}>{s.name}</option>
        ))}
      </select>

      <select style={selectBox} onChange={(e) => setDestination(e.target.value)}>
        <option>Select Destination</option>
        {stations.map((s) => (
          <option key={s.id}>{s.name}</option>
        ))}
      </select>

      <button style={buttonStyle} onClick={findRoute}>
        Find Route
      </button>

      {result && (
        <div style={resultBox}>
          {result.error && <p>{result.error}</p>}

          {!result.error && (
            <>
              <h3>Route Details</h3>

              <p><b>Route:</b></p>

              {result.routeDetails.map((st) => (
                <span
                  key={st.name}
                  style={stationTag(st.name, st.line)}
                >
                  {st.name}
                </span>
              ))}

              <p><b>Total Stations:</b> {result.totalStations}</p>
              <p><b>Interchanges:</b> {result.interchanges}</p>
              <p><b>Fare:</b> ₹{result.fare}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
