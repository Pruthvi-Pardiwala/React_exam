import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRecipes } from "../redux/thunks";
import RecipeDetails from "./RecipeDetails";

function RecipeList() {
  const dispatch = useDispatch();
  const recipes = useSelector((state) => state.recipes);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [filter, setFilter] = useState("");

  useEffect(() => {
    dispatch(fetchRecipes());
  }, [dispatch]);

  let data = [...recipes];

  if (search)
    data = data.filter((r) =>
      r.title.toLowerCase().includes(search.toLowerCase())
    );

  if (filter)
    data = data.filter((r) => r.category === filter);

  if (sort === "name")
    data.sort((a, b) => a.title.localeCompare(b.title));

  if (sort === "time")
    data.sort((a, b) => (a.cookingTime || 0) - (b.cookingTime || 0));

  return (
    <div className="container mt-3">
      <h2>Recipes</h2>
      <div className="d-flex column-gap-3">


      <input
        className="form-control mb-2"
        placeholder="Search"
        onChange={(e) => setSearch(e.target.value)}
        />

      <select
        className="form-control mb-2"
        onChange={(e) => setSort(e.target.value)}
        >
        <option value="">Sort</option>
        <option value="name">Name</option>
        <option value="time">Time</option>
      </select>

      <select
        className="form-control mb-2"
        onChange={(e) => setFilter(e.target.value)}
        >
        <option value="">All</option>
        <option value="Veg">Veg</option>
        <option value="Non-Veg">Non-Veg</option>
      </select>
        </div>
      <div className="d-flex column-gap-3 flex-wrap">

      {data.length > 0 ? (
        data.map((r) => <RecipeDetails key={r.id} recipe={r} />)
      ) : (
        <p className="text-center">No recipes found</p>
      )}
      </div>
    </div>
  );
}

export default RecipeList;