export const DashboardPage = () => {
  return (
    <div>
      <h2 style={{ color: '#ff5722' }}>🏠 Panel Principal de Makand</h2>
      <p>Si ves esto, ¡ya lo logramos!</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginTop: '20px' }}>
        <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
          <strong>Total Equipos</strong>
          <p>156</p>
        </div>
      </div>
    </div>
  );
};