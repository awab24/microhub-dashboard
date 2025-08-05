// components/Sidebar.tsx
import { Nav } from 'react-bootstrap';

export default function Sidebar() {
  return (
    <div className="bg-dark text-white p-3 vh-100 d-flex flex-column sidebar" style={{ width: '250px', minWidth: '250px' }}>
      <div className="mb-4">
        <h3 className="fw-bold mb-0">Hub.</h3>
      </div>

      <Nav className="flex-column gap-1">
        <Nav.Link className="text-white-50 py-2 px-3 rounded hover-bg-secondary" href="#" style={{ fontSize: '0.9rem' }}>
          📊 Dashboard
        </Nav.Link>
        <Nav.Link className="text-white-50 py-2 px-3 rounded hover-bg-secondary" href="#" style={{ fontSize: '0.9rem' }}>
          🍳 Create Recipes
        </Nav.Link>
        <Nav.Link className="text-white py-2 px-3 rounded bg-secondary" href="#" style={{ fontSize: '0.9rem' }}>
          📋 Create Meal Plans
        </Nav.Link>
        <Nav.Link className="text-white-50 py-2 px-3 rounded hover-bg-secondary" href="#" style={{ fontSize: '0.9rem' }}>
          📖 View Your Recipes
        </Nav.Link>
        <Nav.Link className="text-white-50 py-2 px-3 rounded hover-bg-secondary" href="#" style={{ fontSize: '0.9rem' }}>
          👥 Client Management
        </Nav.Link>
        <Nav.Link className="text-white-50 py-2 px-3 rounded hover-bg-secondary" href="#" style={{ fontSize: '0.9rem' }}>
          📁 File Uploader
        </Nav.Link>
      </Nav>
    </div>
  );
}
