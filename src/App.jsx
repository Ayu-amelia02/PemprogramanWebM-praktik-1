function App() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      width: "100vw",                // 🆕 tambahkan lebar penuh
      background: "linear-gradient(135deg, #1f1c2c, #928DAB)",
      color: "white",
      fontFamily: "Segoe UI, sans-serif",
      flexDirection: "column",
      textAlign: "center",           // 🆕 biar teks rata tengah
      margin: 0,
      padding: 0
    }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "10px" }}>Hello React!</h1>
      <p style={{ fontSize: "1.2rem", opacity: 0.9 }}>🎉 Proyek pertamaku dengan React + Vite</p>
    </div>
  );
}

export default App;
