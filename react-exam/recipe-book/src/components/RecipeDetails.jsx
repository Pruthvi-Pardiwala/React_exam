import { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteRecipe, updateRecipe } from "../redux/thunks";

function RecipeDetails({ recipe }) {
  const dispatch = useDispatch();
  const user = localStorage.getItem("user"); 

  const [isEditing, setIsEditing] = useState(false);

  const [form, setForm] = useState({
    title: recipe.title || "",
    ingredients: recipe.ingredients || "",
    category: recipe.category || "",
    cookingTime: recipe.cookingTime || "",
    instructions: recipe.instructions || "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = () => {
    if (!form.title || !form.ingredients || !form.category) {
      alert("Required fields missing");
      return;
    }

    dispatch(
      updateRecipe(recipe.id, {
        ...form,
        cookingTime: Number(form.cookingTime),
      })
    );

    setIsEditing(false);
  };

  return (
    <div className="card p-3 mt-3">
      {isEditing ? (
        <>
          <input className="form-control mb-2" name="title" value={form.title} onChange={handleChange} />
          <textarea className="form-control mb-2" name="ingredients" value={form.ingredients} onChange={handleChange} />
          <select className="form-control mb-2" name="category" value={form.category} onChange={handleChange}>
            <option value="">Select</option>
            <option value="Veg">Veg</option>
            <option value="Non-Veg">Non-Veg</option>
          </select>
          <input type="number" className="form-control mb-2" name="cookingTime" value={form.cookingTime} onChange={handleChange} />
          <textarea className="form-control mb-2" name="instructions" value={form.instructions} onChange={handleChange} />

          <button className="btn btn-success mb-2" onClick={handleUpdate}>Save</button>
          <button className="btn btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <h5>{recipe.title}</h5>
          <p><strong>Ingredients:</strong> {recipe.ingredients}</p>
          <p><strong>Category:</strong> {recipe.category}</p>
          <p><strong>Cooking Time:</strong> {recipe.cookingTime} mins</p>
          <p><strong>Instructions:</strong> {recipe.instructions}</p>

          {user && (
            <>
              <button className="btn btn-warning mb-2" onClick={() => setIsEditing(true)}>Edit</button>
              <button className="btn btn-danger" onClick={() => dispatch(deleteRecipe(recipe.id))}>Delete</button>
            </>
          )}
        </>
      )}
    </div>
  );
}

export default RecipeDetails;