import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";
import RecipeCard from "../components/recipes/RecipeCard";
import StatusMessage from "../components/ui/StatusMessage";
import Button from "../components/ui/Button";
import "./ProfilePage.css";

export default function ProfilePage() {
  const { user, updateUser, logout } = useAuth();
  const { favorites, toggleFavorite } = useFavorites();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Profile - Cookpal";
  }, []);

  const handleToggleFavorite = useCallback(
    (id) => toggleFavorite(favorites.find((r) => r.id === id)),
    [favorites, toggleFavorite],
  );

  function handleSave(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Name cannot be empty");
      return;
    }
    updateUser({ name: name.trim() });
    setEditing(false);
  }

  function handleCancel() {
    setName(user.name);
    setError("");
    setEditing(false);
  }

  function handlePhotoChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 1024 * 1024) {
      setError("Photo must be smaller than 1 MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => updateUser({ photo: reader.result });
    reader.readAsDataURL(file);
  }

  return (
    <div className="page-container profile-page">
      <section className="profile-card">
        <div className="profile-photo-column">
          <div className="profile-photo">
            {user.photo ? (
              <img src={user.photo} alt="" />
            ) : (
              <span>{user.name[0].toUpperCase()}</span>
            )}
          </div>
          <label className="profile-photo-button">
            Change photo
            <input type="file" accept="image/*" onChange={handlePhotoChange} />
          </label>
        </div>

        <div className="profile-info">
          {editing ? (
            <form className="profile-name-form" onSubmit={handleSave}>
              <input
                aria-label="Name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError("");
                }}
              />
              <Button type="submit">Save</Button>
              <Button type="button" variant="secondary" onClick={handleCancel}>
                Cancel
              </Button>
            </form>
          ) : (
            <div className="profile-name-row">
              <h1>{user.name}</h1>
              <Button
                type="button"
                variant="secondary"
                onClick={() => setEditing(true)}
              >
                Edit
              </Button>
            </div>
          )}

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <p className="profile-email">{user.email}</p>
          {user.level && <p>Cooking level: {user.level}</p>}

          <Button type="button" variant="secondary" onClick={logout}>
            Log out
          </Button>
        </div>
      </section>

      <section className="profile-favorites">
        <h2>Favorite recipes</h2>
        {favorites.length === 0 ? (
          <StatusMessage message="No favorites yet" />
        ) : (
          <div className="recipe-grid">
            {favorites.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                isFavorite={true}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}