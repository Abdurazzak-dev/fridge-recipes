import './ActionCardList.css';
import ActionCard from './ActionCard';

const actions = [
  { label: 'All recipes', to: '/recipes', tone: 'coral' },
  { label: 'Top rated', to: '/recipes?sort=rating', tone: 'lime' },
  { label: 'Desserts', to: '/recipes?category=Dessert', tone: 'gold' },
  { label: 'Vegetarian', to: '/recipes?category=Vegetarian', tone: 'orange' },
  { label: 'My favorites', to: '/favorites', tone: 'green' },
];

export default function ActionCardList() {
  return (
    <nav className="action-card-list" aria-label="Explore Cookpal">
      {actions.map((action) => (
        <ActionCard key={action.label} {...action} />
      ))}
    </nav>
  );
}
