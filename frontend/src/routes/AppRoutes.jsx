// import { Routes, Route, Navigate } from "react-router-dom";
// import Login from "../pages/auth/Login";
// import DashboardLayout from "../components/layout/DashboardLayout";
// import Home from "../pages/dashboard/Home";
// import Products from "../pages/dashboard/Products";
// import Published from "../pages/dashboard/Published";
// import Unpublished from "../pages/dashboard/Unpublished";
// import CreateProduct from "../pages/dashboard/CreateProduct";

// export default function AppRoutes() {
//   return (
//     <Routes>
//       <Route path="/login" element={<Login />} />

//       <Route path="/dashboard" element={<DashboardLayout />}>
        
//         <Route index element={<Navigate to="home" replace />} />

       
//         <Route path="home" element={<Home />}>
        
//           <Route index element={<Navigate to="published" replace />} />
//           <Route path="published" element={<Published />} />
//           <Route path="unpublished" element={<Unpublished />} />
//         </Route>

   
//         <Route path="products" element={<Products />}>
//           <Route path="create" element={<CreateProduct />} />
//         </Route>
//       </Route>

//       <Route path="*" element={<Navigate to="/login" />} />
//     </Routes>
//   );
// }
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/auth/Login";
import DashboardLayout from "../components/layout/DashboardLayout";
import Home from "../pages/dashboard/Home";
import Products from "../pages/dashboard/Products";
import Published from "../pages/dashboard/Published";
import Unpublished from "../pages/dashboard/Unpublished";
import CreateProduct from "../pages/dashboard/CreateProduct";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Navigate to="home" replace />} />

        <Route path="home" element={<Home />}>
          <Route index element={<Navigate to="published" replace />} />
          <Route path="published" element={<Published />} />
          <Route path="unpublished" element={<Unpublished />} />
        </Route>

        <Route path="products" element={<Products />}>
          <Route path="create" element={<CreateProduct />} />
        </Route>
      </Route>
      

      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}
