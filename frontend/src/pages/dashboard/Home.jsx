import { NavLink, Outlet } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <div className="tabs">
        <NavLink to="published">Published</NavLink>
        <NavLink to="unpublished">Unpublished</NavLink>
      </div>

      <Outlet />
    </div>
  );
}
