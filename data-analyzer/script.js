let peaksData = [];

// TAB SYSTEM (smooth switching)
function showTab(tab) {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  document.getElementById(tab).classList.add("active");
}

// INIT (avoid null errors)
window.onload = () => {
  simulate();
};

// SIMULATION (Beer-Lambert Law)
document.getElementById("conc").oninput = simulate;
document.getElementById("path").oninput = simulate;


function simulate() {
  let c = parseFloat(document.getElementById("conc").value);
  let l = parseFloat(document.getElementById("path").value);

  let I0 = 100;

  // Beer-Lambert: A = εcl (ε = 1 assumed)
  let A = c * l;

  // I = I0 * 10^(-A)
  let I = I0 * Math.pow(10, -A);

  if (c === 0 || l === 0) {
    I = I0;
    A = 0;
  }

  // UI UPDATE
  document.getElementById("cVal").innerText = c.toFixed(2);
  document.getElementById("lVal").innerText = l.toFixed(2);

  document.getElementById("resultText").innerText = I.toFixed(2);
  document.getElementById("absorbanceText").innerText = A.toFixed(2);

  // BEAM INTENSITY
  document.getElementById("outBeam").style.opacity = Math.max(0.1, I / 100);

  // REALISTIC LIQUID COLOR (darker = more concentration)
  let blue = Math.max(50, 255 - c * 50);
  let red = Math.min(150, c * 30);

  document.getElementById("liquid").style.background =
    `linear-gradient(to top, rgb(${red},0,${blue}), #4f46e5)`;

  // LIQUID HEIGHT (visual effect)
  document.getElementById("liquid").style.height = `${50 + c * 8}%`;
}

// FILE ANALYZER
document.getElementById("fileInput").addEventListener("change", function(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = function(event) {
    const rows = event.target.result.split('\n');

    let x = [], y = [];

    rows.forEach(r => {
      let c = r.trim().split(',');
      if (c.length >= 2) {
        let xv = parseFloat(c[0]);
        let yv = parseFloat(c[1]);

        if (!isNaN(xv) && !isNaN(yv)) {
          x.push(xv);
          y.push(yv);
        }
      }
    });

    peaksData = findPeaks(x, y);

    drawChart(x, y, peaksData);
    showResults(peaksData);
  };

  reader.readAsText(file);
});

// IMPROVED PEAK DETECTION (with threshold)
function findPeaks(x, y) {
  let peaks = [];
  let threshold = Math.max(...y) * 0.2; // ignore noise

  for (let i = 1; i < y.length - 1; i++) {
    if (y[i] > y[i - 1] && y[i] > y[i + 1] && y[i] > threshold) {
      peaks.push({ x: x[i], y: y[i] });
    }
  }

  return peaks;
}

// GRAPH (professional style)
function drawChart(x, y, peaks) {
  Plotly.newPlot("chart", [
    {
      x: x,
      y: y,
      mode: "lines",
      name: "Spectrum",
      line: { width: 3 }
    },
    {
      x: peaks.map(p => p.x),
      y: peaks.map(p => p.y),
      mode: "markers",
      name: "Peaks",
      marker: { size: 10 }
    }
  ], {
    title: "Spectrum Analysis",
    paper_bgcolor: "#020617",
    plot_bgcolor: "#020617",
    font: { color: "white" },
    xaxis: { title: "Wavelength" },
    yaxis: { title: "Intensity" }
  });
}

// RESULT DISPLAY
function showResults(peaks) {
  let container = document.getElementById("results");

  if (peaks.length === 0) {
    container.innerHTML = "<p>No peaks detected</p>";
    return;
  }

  let html = "<h3>Detected Peaks</h3>";

  peaks.forEach(p => {
    html += `<p>📍 Wavelength: ${p.x.toFixed(2)} | Intensity: ${p.y.toFixed(2)}</p>`;
  });

  container.innerHTML = html;
}

// REPORT (professional PDF)
function generateReport() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text("Spectroscopy Analysis Report", 10, 10);

  doc.setFontSize(12);
  doc.text("Detected Peaks:", 10, 20);

  let yPos = 30;

  peaksData.forEach(p => {
    doc.text(`Wavelength: ${p.x.toFixed(2)}, Intensity: ${p.y.toFixed(2)}`, 10, yPos);
    yPos += 8;
  });

  Plotly.toImage(document.getElementById("chart")).then(img => {
    doc.addImage(img, 'PNG', 10, yPos + 10, 180, 80);
    doc.save("Spectroscopy_Report.pdf");
  });
}
