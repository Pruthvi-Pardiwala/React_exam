import { useState } from "react";
import { useDispatch } from "react-redux";
import { addRecipe } from "../redux/thunks";

function RecipeForm() {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    title: "",
    ingredients: "",
    category: "",
    instructions: "",
    cookingTime: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();

    if (!form.title || !form.ingredients || !form.category) {
      alert("Title, Ingredients and Category are required");
      return;
    }

    dispatch(
      addRecipe({
        ...form,
        cookingTime: Number(form.cookingTime),
      })
    );

    setForm({
      title: "",
      ingredients: "",
      category: "",
      instructions: "",
      cookingTime: "",
    });
  };

  return (
    <form onSubmit={submit} className="container w-50 mt-5">
      <h3 className="mb-3">Add Recipe</h3>

      <input
        className="form-control mb-2"
        name="title"
        placeholder="Recipe Title"
        value={form.title}
        onChange={handleChange}
      />

      <textarea
        className="form-control mb-2"
        name="ingredients"
        placeholder="Ingredients"
        value={form.ingredients}
        onChange={handleChange}
      />

      <select
        className="form-control mb-2"
        name="category"
        value={form.category}
        onChange={handleChange}
      >
        <option value="">Select Category</option>
        <option value="Veg">Veg</option>
        <option value="Non-Veg">Non-Veg</option>
      </select>

      <input
        type="number"
        className="form-control mb-2"
        name="cookingTime"
        placeholder="Cooking Time"
        value={form.cookingTime}
        onChange={handleChange}
      />

      <textarea
        className="form-control mb-2"
        name="instructions"
        placeholder="Instructions"
        value={form.instructions}
        onChange={handleChange}
      />

      <button className="btn btn-success w-100">Add Recipe</button>
    </form>
  );
}

export default RecipeForm;