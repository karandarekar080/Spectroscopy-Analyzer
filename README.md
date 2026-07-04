# 🧪 Virtual Spectroscopy Lab

An interactive web application that demonstrates the **Beer–Lambert Law** through a virtual spectrophotometer simulation and provides a **Spectrum Analyzer** for analyzing uploaded CSV data with automatic peak detection and PDF report generation.

## ✨ Features

- 🔬 Interactive Spectrophotometer Simulation
- 📈 Real-time Beer–Lambert Law calculations
- 🎚 Adjustable Concentration and Path Length
- 🌈 Dynamic Light Beam & Solution Visualization
- 📊 Spectrum Analyzer using CSV files
- 📍 Automatic Peak Detection
- 📄 PDF Report Generation
- 📱 Responsive and Modern UI

## 🛠 Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Plotly.js
- jsPDF
- Google Fonts (Poppins)

## 📂 Project Structure

```
Virtual-Spectroscopy-Lab/
│── index.html
│── style.css
│── script.js
│── README.md
└── sample.csv (optional)
```

## 🚀 Getting Started

1. Clone the repository
   ```bash
   git clone https://github.com/your-username/Virtual-Spectroscopy-Lab.git
   ```

2. Open `index.html` in your browser or run it using **VS Code Live Server**.

## 📊 CSV Format

Upload a CSV file in the following format:

```csv
200,10
210,15
220,25
230,80
240,30
260,90
280,15
300,5
```

- Column 1 → Wavelength
- Column 2 → Intensity

## 📚 Beer–Lambert Law

The simulation is based on:

**A = ε × c × l**

where:
- **A** = Absorbance
- **c** = Concentration
- **l** = Path Length
- **ε** = Molar Absorptivity (assumed as 1)

The transmitted intensity is calculated as:

**I = I₀ × 10⁻ᴬ**

## 📸 Screenshots

- Home Page
- Spectrophotometer Simulation
- Spectrum Analyzer
- PDF Report

(Add your screenshots here.)

## 🔮 Future Enhancements

- Noise filtering
- Baseline correction
- Real spectroscopy datasets
- Excel export
- Save experiment history

## 👨‍💻 Author

**Karan Darekar**

Electrical Engineering Student | AI & Web Development Enthusiast

## ⭐ Support

If you found this project useful, please give it a **⭐ Star** on GitHub!
