const AnalyticsInstructions = () => {
  // Use import.meta.env for Vite instead of process.env
  if (import.meta.env.PROD) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      zIndex: 9999,
      background: '#DA4F23',
      color: 'white',
      padding: '10px',
      borderRadius: '8px',
      fontSize: '12px',
      maxWidth: '200px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
    }}>
      <strong>Modo Desenvolvedor:</strong><br/>
      Lembre-se de configurar os IDs reais do Google Analytics em <code>src/utils/analytics.js</code> antes do deploy final.
    </div>
  );
};

export default AnalyticsInstructions;
