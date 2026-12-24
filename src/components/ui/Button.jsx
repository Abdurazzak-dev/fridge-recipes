import './Button.css';

function Button({children, variant='primary', isDisabled=false, ...props}){
  return (
  <button className={`button-${variant} ${isDisabled ? 'is-disabled' : ''}`.trim()} {...props} disabled={isDisabled}>
    {children}
  </button>
  );
}

export default Button;