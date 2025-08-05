// components/MacroSummary.tsx
export default function MacroSummary() {
  return (
    <div className="p-3 shadow-sm bg-white rounded border" style={{ minWidth: '200px' }}>
      <h5 className="mb-3 fw-bold">Macros</h5>
      <div className="d-flex flex-column gap-2">
        <div className="d-flex justify-content-between align-items-center">
          <span className="text-muted">Calories</span>
          <span className="fw-semibold">2237 g</span>
        </div>
        <div className="d-flex justify-content-between align-items-center">
          <span className="text-muted">Protein</span>
          <span className="fw-semibold">302 g</span>
        </div>
        <div className="d-flex justify-content-between align-items-center">
          <span className="text-muted">Fats</span>
          <span className="fw-semibold">0 g</span>
        </div>
        <div className="d-flex justify-content-between align-items-center">
          <span className="text-muted">Carbs</span>
          <span className="fw-semibold">478 g</span>
        </div>
      </div>
    </div>
  );
}
