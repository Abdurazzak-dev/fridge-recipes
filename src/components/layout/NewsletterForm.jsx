import './NewsletterForm.css';
import { useState } from 'react';
import Button from '../ui/Button';

export default function NewsletterForm() {
  const [isSubscribed, setIsSubscribed] = useState(false);

  function subscribe(event) {
    event.preventDefault();
    setIsSubscribed(true);
    event.currentTarget.reset();
  }

  return (
    <div className="newsletter" id="newsletter">
      <h2>Get inspired</h2>
      <p>Fresh recipes and cooking ideas, straight to your inbox.</p>
      <form onSubmit={subscribe}>
        <label className="sr-only" htmlFor="newsletter-email">Your email</label>
        <input id="newsletter-email" name="email" type="email" placeholder="Your Email" required />
        <Button type="submit">Subscribe</Button>
      </form>
      {isSubscribed && <p id="newsletter-success" role="status">Thanks for subscribing!</p>}
    </div>
  );
}
