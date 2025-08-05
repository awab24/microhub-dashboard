// components/MealCard.tsx
import { Card, Button } from 'react-bootstrap';

export default function MealCard({ day, meal }) {
  return (
    <Card className="mb-3 shadow-sm">
      <Card.Header>{day}</Card.Header>
      <Card.Body>
        <p>{meal}</p>
        <img src="/meal.png" alt="starter" style={{ width: '50px' }} />
      </Card.Body>
    </Card>
  );
}
