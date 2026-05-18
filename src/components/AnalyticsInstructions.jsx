const AnalyticsInstructions = () => {
  // Use import.meta.env for Vite instead of process.env
  if (import.meta.env.PROD) return null;

  return (
    <div className="analytics-instructions">
    </div>
  );
};

export default AnalyticsInstructions;
