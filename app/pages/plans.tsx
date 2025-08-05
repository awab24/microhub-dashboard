// pages/plans.tsx
import Sidebar from '@/components/Sidebar';
import MacroSummary from '@/components/MacroSummary';
import MealCard from '@/components/MealCard';
import { Button } from 'react-bootstrap';

// Sample meal data to match the screenshot
const mealPlanData = {
  Saturday: {
    breakfast: 'Starter',
    lunch: undefined,
    dinner: undefined
  },
  Sunday: {
    breakfast: 'Starter',
    lunch: undefined,
    dinner: undefined
  },
  Monday: {
    breakfast: undefined,
    lunch: undefined,
    dinner: undefined
  },
  Tuesday: {
    breakfast: 'Starter',
    lunch: undefined,
    dinner: undefined
  },
  Wednesday: {
    breakfast: undefined,
    lunch: undefined,
    dinner: undefined
  },
  Friday: {
    breakfast: undefined,
    lunch: undefined,
    dinner: undefined
  }
};

export default function PlansPage() {
  return (
    <div className="d-flex min-vh-100">
      <Sidebar />
      <div className="flex-grow-1 p-4 bg-light">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="mb-0">
            <span role="img" aria-label="edit" className="me-2">✏️</span>
            Mock Test Meal Plans
          </h4>
          <div className="d-flex gap-2">
            <Button variant="primary" size="sm">Save Meal Plan</Button>
            <Button variant="outline-danger" size="sm">Delete Meal Plan</Button>
          </div>
        </div>

        {/* Macros and Action Buttons */}
        <div className="d-flex justify-content-between align-items-start mb-4">
          <MacroSummary />
        </div>

        {/* Meal Plan Grid */}
        <div className="row g-3">
          {Object.entries(mealPlanData).map(([day, meals]) => (
            <div key={day} className="col-lg-4 col-md-6">
              <MealCard day={day} meals={meals} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
