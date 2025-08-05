// components/MealCard.tsx
import { Card, Button, Dropdown } from 'react-bootstrap';
import Image from 'next/image';

interface MealCardProps {
  day: string;
  meals?: {
    breakfast?: string;
    lunch?: string;
    dinner?: string;
  };
}

export default function MealCard({ day, meals }: MealCardProps) {
  return (
    <Card className="mb-3 shadow-sm border-0 meal-card" style={{ minHeight: '300px' }}>
      <Card.Header className="bg-light border-0 fw-bold text-center py-3">
        {day}
      </Card.Header>
      <Card.Body className="p-3">
        {/* Breakfast */}
        <div className="mb-3">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="fw-semibold text-muted small">Breakfast</span>
            <Dropdown>
              <Dropdown.Toggle variant="link" size="sm" className="p-0 text-decoration-none">
                ⋮
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item>Edit</Dropdown.Item>
                <Dropdown.Item>Remove</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
          {meals?.breakfast ? (
            <div className="d-flex align-items-center gap-2">
              <Image src="/meal.svg" alt="meal" width={40} height={40} style={{ borderRadius: '8px' }} />
              <span className="small">{meals.breakfast}</span>
            </div>
          ) : (
            <div className="text-center py-2">
              <Button variant="outline-secondary" size="sm">+ Add Meal</Button>
            </div>
          )}
        </div>

        {/* Lunch */}
        <div className="mb-3">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="fw-semibold text-muted small">Lunch</span>
            <Dropdown>
              <Dropdown.Toggle variant="link" size="sm" className="p-0 text-decoration-none">
                ⋮
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item>Edit</Dropdown.Item>
                <Dropdown.Item>Remove</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
          {meals?.lunch ? (
            <div className="d-flex align-items-center gap-2">
              <Image src="/meal.svg" alt="meal" width={40} height={40} style={{ borderRadius: '8px' }} />
              <span className="small">{meals.lunch}</span>
            </div>
          ) : (
            <div className="text-center py-2">
              <Button variant="outline-secondary" size="sm">+ Add Meal</Button>
            </div>
          )}
        </div>

        {/* Dinner */}
        <div className="mb-3">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="fw-semibold text-muted small">Dinner</span>
            <Dropdown>
              <Dropdown.Toggle variant="link" size="sm" className="p-0 text-decoration-none">
                ⋮
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item>Edit</Dropdown.Item>
                <Dropdown.Item>Remove</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
          {meals?.dinner ? (
            <div className="d-flex align-items-center gap-2">
              <Image src="/meal.svg" alt="meal" width={40} height={40} style={{ borderRadius: '8px' }} />
              <span className="small">{meals.dinner}</span>
            </div>
          ) : (
            <div className="text-center py-2">
              <Button variant="outline-secondary" size="sm">+ Add Meal</Button>
            </div>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}
