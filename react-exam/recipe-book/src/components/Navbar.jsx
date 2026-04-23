import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = localStorage.getItem("user");

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="bg-dark text-white p-3 d-flex justify-content-between">
      <div>
        <Link className="text-white ms-5 text-uppercase text-decoration-none" to="/">Home</Link>

        {user && (
          <Link className="text-white ms-3 text-uppercase text-decoration-none" to="/add">
            Add Recipe
          </Link>
        )}
      </div>

      <div className="me-5">
        {user ? (
          <button className="btn btn-danger text-decoration-none" onClick={logout}>
            Logout
          </button>
        ) : (
          <Link className="btn btn-success text-decoration-none" to="/login">
            Login
          </Link>
        )}
      </div>
    </div>
  );
}

export default Navbar;