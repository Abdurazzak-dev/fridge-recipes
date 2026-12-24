import './SectionTitle.css';

function SectionTitle({ id, title, subtitle }) {
  return <h2 className="section-title"  id={id}>{title}{subtitle && <p className='section-subtitle'>{subtitle}</p>}</h2>;
}

export default SectionTitle;
 