import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";

import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import Home from "./pages/Home";
import About from "./Pages/About";
<<<<<<< HEAD
import Contact from "./components/home/Contact";
=======
import Services from "./Pages/Services";
>>>>>>> 59b860abd20d80d6f8a4cb0a571293ccaf18af6f


import Contact from "./components/ContactCom/Cantact";
import Blogs from "./Pages/Blogs";
import BlogDetail from "./components/Blogs/BlogDetail";
import ScrollToTop from "./components/ScrollToTop";
import PrivacyPolicy from "./components/policy/PrivacyPolicy";
import TermsOfService from "./components/policy/TermsOfService";
import AccessibilityPage from "./components/policy/AccessibilityPage";

const MainLayout = () => {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: "/", element: <Home /> },
<<<<<<< HEAD
      {path:"/about",element:<About/>},
      {path:"/contact",element:<Contact/>}
=======

      // ✅ Both versions of About, Services, ContactPage & Contact included
      { path: "/about", element: <About /> },
      { path: "/services", element: <Services /> },

      { path: "/contact", element: <Contact /> },

      // ✅ Blog pages
      { path: "/blogs", element: <Blogs /> },
      { path: "/blogDetail/:id", element: <BlogDetail /> },
      { path: "/privacy-policy", element: <PrivacyPolicy /> },
      { path: "/terms-of-service", element: <TermsOfService /> },
      { path: "/accessibility", element: <AccessibilityPage /> },
>>>>>>> 59b860abd20d80d6f8a4cb0a571293ccaf18af6f
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
