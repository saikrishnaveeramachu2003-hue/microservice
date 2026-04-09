import Allcoursesdropdowm from "./Allcoursesdropdowm";
import Aboutdrop from "./Aboutdrop";
import Servicesdrop from "./Servicesdrop";
import Register from "./Register";


export const navItems = [
  {
    id: 2,
    title: "Our Training Programs",
    component: Allcoursesdropdowm,   // ✅ comma added
    Cname: "nav-item",
  },
  {
    id: 3,
    title: "Project Showcase",
    component: Aboutdrop,
    Cname: "nav-item",
  },
  {
    id: 4,
    title: "Support",
    path: "/placement-preparation",
    Cname: "nav-item",
  },
  {
    id: 6,
    title: "Upcoming Batches",
    component:Servicesdrop,
    Cname: "nav-item",
  },
  {
    id: 7,
    title: "Gallery",
    path: "/gallery",
    Cname: "nav-item",
  },
  {
    id: 8,
    title: "Testimonials",
    path: "/testimonials",
    Cname: "nav-item",
  },
  {
    id: 9,
    title: "Enroll Now",
    component:Register,
    Cname: "nav-item",
  },
  {
    id: 10,
    title: "Insights",
    path: "/",
    Cname: "nav-item",
  },
  {
    id: 11,
    title: "Contact",
    path: "/contact-us",
    Cname: "nav-item",
  },
];