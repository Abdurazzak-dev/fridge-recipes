import { useEffect, useState } from "react";
import Button from "../components/ui/Button"; 

export default function ContactPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    document.title = "Contact - Cookpal";
  }, []);

  const emailError = email.includes("@") ? "" : "Введите корректный email";
  const messageError = message.trim().length >= 10 ? "" : "Минимум 10 символов";
  const isValid = !emailError && !messageError;

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) return <p role="status">Message sent</p>;

  return (
    <form onSubmit={handleSubmit}>
      <h1>Contact</h1>

      <label htmlFor="email">Email</label>
      <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}/>
      {email && emailError && <p role="alert">{emailError}</p>}

      <label htmlFor="message">Message</label>
      <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)}/>
      {message && messageError && <p role="alert">{messageError}</p>}

      <Button type="submit" isDisabled={!isValid}>Send</Button>
    </form>
  );
}