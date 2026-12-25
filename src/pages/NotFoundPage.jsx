import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import "./NotFoundPage.css";

function NotFoundPage() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Page not found - Cookpal";
  }, []);

  return (
    <section className="not-found">
      <p className="not-found-code">404</p>
      <h1 className="not-found-title">Page not found</h1>
      <p className="not-found-text">
        Sorry, the page you are looking for does not exist.
      </p>
      <Button onClick={() => navigate("/")}>Go to home page</Button>
    </section>
  );
}

export default NotFoundPage;
