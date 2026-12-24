import './ActionCardList.css';
import ActionCard from './ActionCard';

const actions = [
  { label: 'Recipes & Menus', tone: 'coral' },
  { label: 'Share your recipe', tone: 'lime' },
  { label: 'Custom meal plan', tone: 'gold' },
  { label: 'Create grocery list', tone: 'orange' },
  { label: 'Cooking Tips & Tricks', tone: 'green' },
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
