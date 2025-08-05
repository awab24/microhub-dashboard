// pages/plans.tsx
import Sidebar from '@/components/Sidebar';
import MacroSummary from '@/components/MacroSummary';
import MealCard from '@/components/MealCard';
import { Button } from 'react-bootstrap';

export default function PlansPage() {
  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1 p-4">
        <h4>Mock Test Meal Plans <span role="img" aria-label="edit">✏️</span></h4>

        <div className="d-flex gap-3 my-3">
          <MacroSummary />
          <div>
            <Button className="me-2">Save Meal Plan</Button>
            <Button variant="danger">Delete Meal Plan</Button>
          </div>
        </div>

        <div className="row">
          {['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Friday'].map((day) => (
            <div key={day} className="col-md-4">
              <MealCard day={day} meal="Breakfast" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
