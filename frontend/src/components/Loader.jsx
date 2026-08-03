export default function Loader({ label = "Loading..." }) {
  return (
    <div className="loader-wrap">
      <div className="spinner-border text-primary me-2" role="status" />
      <span className="text-muted">{label}</span>
    </div>
  );
}
