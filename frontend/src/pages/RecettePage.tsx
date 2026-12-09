import type { SubmitEvent } from "react";

export default function CreateRecette() {
  const hSubmit = (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);

    fetch("http://localhost:4512/pains", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  };

  return (
    <>
      <h2>Créer une nouvelle recette</h2>
      <form onSubmit={hSubmit}>
        <label>
          Titre
          <input type="text" name="name" />
        </label>
        <label>
          Ingredient
          <textarea name="ingredients"></textarea>
        </label>
        <label>
          img_url
          <input type="text" name="img_url" />
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </>
  );
}
