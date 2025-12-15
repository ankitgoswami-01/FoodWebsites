import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>
        Productr
        <span>
          <img
            src="/Vector.png"
            alt=""
            style={{ width: "23px", height: "22px" }}
          />
        </span>
      </h2>
      <div className="search_box">
        <img src="/search.png" alt="search" className="search-icon" />
        <input type="text" placeholder="Search " />
      </div>

      <div className="underline"></div>

      <nav>
        <NavLink to="/dashboard/home" className="nav-item">
          <img src="/home.png" alt="Home" className="nav-icon" />
          <span>Home</span>
        </NavLink>

        <NavLink to="/dashboard/products" className="nav-item">
          <img src="/product.png" alt="Products" className="nav-icon" />
          <span>Products</span>
        </NavLink>
      </nav>
    </aside>
  );
}
