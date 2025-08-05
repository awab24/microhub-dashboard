// components/Sidebar.tsx
import { Nav } from 'react-bootstrap';

export default function Sidebar() {
  return (
    <div className="bg-dark text-white p-3 vh-100" style={{ width: '250px' }}>
      <h3>Hub.</h3>
      <Nav className="flex-column">
        <Nav.Link className="text-white" href="#">Dashboard</Nav.Link>
        <Nav.Link className="text-white" href="#">Create Recipes</Nav.Link>
        <Nav.Link className="text-white" href="#">Create Meal Plans</Nav.Link>
        <Nav.Link className="text-white" href="#">View Your Recipes</Nav.Link>
        <Nav.Link className="text-white" href="#">Client Management</Nav.Link>
        <Nav.Link className="text-white" href="#">File Uploader</Nav.Link>
      </Nav>
    </div>
  );
}
