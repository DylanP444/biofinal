export default function TopBar({ status }) {
  return (
    <div className="topbar">
      <div>
        <h1 className="title">Sentinel Monitor</h1>
        <div className="subtitle">
          Organ Transport Viability System
        </div>
      </div>

      <span className={`status ${status.toLowerCase()}`}>
        {status}
      </span>
    </div>
  );
}
