export default function AlertBanner({ danger, predictedTemp }) {
  if (!danger) return null;

  return (
    <div className="alert-banner">
      ⚠️ Predicted thermal failure — projected temp {predictedTemp} °C
    </div>
  );
}
