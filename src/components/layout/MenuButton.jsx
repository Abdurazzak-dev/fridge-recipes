import "./MenuButton.css";
import menuIcon from '../../assets/menu.svg';

function MenuButton({isOpen, onToggle}){
    return (
         <button
            className="menu-toggle"
            type="button"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            onClick={onToggle}>
            <img src={menuIcon} id="menu-icon" alt="" />
        </button>
    )
}

export default MenuButton;