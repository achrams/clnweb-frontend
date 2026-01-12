/**
 * @typedef {object} RouterType
 * @property {string} name
 * @property {string} path
 * @property {React.JSX.Element} component
 * @property {boolean} [admin]
 */

import AddNews from "./pages/admin-wp/news/add_news";
import EditNews from "./pages/admin-wp/news/edit_news";
import NewsPage from "./pages/admin-wp/news/news";
import News from "./pages/news/news";
import NewsDetail from "./pages/news/news_detail";
import AboutUs from "./pages/static_pages/about_us";
import ContactUs from "./pages/static_pages/contact_us";
import Home from "./pages/static_pages/home";
import HomeAdmin from "./pages/admin-wp/home";
import PrivacyPolicy from "./pages/static_pages/privacy_policy";

/**
 * @type {RouterType[]}
 */
const router = [
  {
    name: "Home",
    path: "/",
    component: <Home />,
  },
  {
    name: "About Us",
    path: "/about-us",
    component: <AboutUs />,
  },
  {
    name: "Program",
    path: "/about-us",
    component: <AboutUs />,
  },
  {
    name: "News",
    path: "/news",
    // component: <News />,
    children: [
      {
        name: "News",
        path: "/news",
        component: <News />,
      },
      {
        name: "Detail News",
        path: "/news/:slug",
        component: <NewsDetail />,
      },
    ],
  },
  {
    name: "Contact Us",
    path: "/contact-us",
    component: <ContactUs />,
  },
  {
    name: "Privacy Policy",
    path: "/privacy-policy",
    component: <PrivacyPolicy />,
  },
];

/**
 * @type {RouterType}
 */
export const adminRoute = [
  {
    name: "home",
    path: "/admin-wp/",
    component: <HomeAdmin />,
    hidden: true,
  },
  {
    name: "News",
    path: "/admin-wp/news",
    // component:,
    children: [
      {
        name: "News",
        path: "/admin-wp/news/",
        component: <NewsPage />,
      },
      {
        name: "Add News",
        path: "/admin-wp/news/add",
        component: <AddNews />,
      },
      {
        name: "Add News",
        path: "/admin-wp/news/edit/:id",
        component: <EditNews />,
      },
    ],
  },
];

export default router;
