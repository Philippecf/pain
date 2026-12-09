import { type SubmitEvent, useEffect, useState } from "react";
import type { Pain } from "../types/pain";
import { useNavigate, useParams } from "react-router";

export default function EditPainPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pain, setPain] = useState<Pain | null>(null);

  useEffect(() => {
    async function fetchdata() {
      const rawdata = await fetch(`http://localhost:4512/pains/${id}`);
      const cleanData = (await rawdata.json()) as Pain;
      setPain(cleanData);
    }
    fetchdata();
  }, []);
  const Changement = async (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);

    await fetch(`http://localhost:4512/pains/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    navigate(`/${id}`);
  };
  if (pain === null) {
    return <p>Waiting for Pain n°{id}...</p>;
  }

  return (
    <article>
      <h1>
        Edition du Pain n°{id}: {pain.name}
      </h1>
      <form onSubmit={Changement}>
        <label>
          Name
          <input type="text" name="name" defaultValue={pain.name} />
        </label>
        <label>
          Ingredients
          <textarea
            name="ingredients"
            defaultValue={pain.ingredients}
          ></textarea>
        </label>
        <label>
          Img_url
          <input type="text" name="img_url" defaultValue={pain.img_url} />
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </article>
  );
}
