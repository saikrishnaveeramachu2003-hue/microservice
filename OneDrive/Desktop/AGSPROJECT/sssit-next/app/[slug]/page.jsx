import { notFound } from "next/navigation";
import { seoMap } from "../seoMap";
/* ================= MAIN ================= */
import OurTraining from "../../Components/Implementation/OurTraining";

import Individual from "../../Components/Implementation/Individual";

import Contact from "../../Components/Implementation/contact";
import Placement from "../../Components/Implementation/Placement";
import PlacementPreparationPage from "../../Components/Implementation/Placement_preparation";
import Faculty from "../../Components/Implementation/Faculty";

import About from "../../Components/Implementation/About";
import PythonTraining from "../../Components/python/PythonTraining";

/* ================= PORTFOLIO ================= */
import ItTraining from "../../Components/Ourportfolio/Ittrainung";
import Internship from "../../Components/Ourportfolio/Intershipe";
import WorkShop from "../../Components/Ourportfolio/WorkShop";
import Development from "../../Components/Ourportfolio/Development";

/* ================= BATCHES ================= */
import Offline from "../../Components/NewBatches/Offline";
import Online from "../../Components/NewBatches/Online";

/* ================= REGISTER ================= */
import PlacementRegister from "../../Components/Register/Placementregister";
import Demo from "../../Components/Register/Demo";

/* ================= GALLERY ================= */
import Gallerymain from "../../Components/Gallery/Gallerymain";
import JavaTraining from "../../Components/java/JavaTrainingInstitute";
import DotNetTraining from "../../Components/dotnet/DotNetTraining";
import DSTraining from "../../Components/ds-with-gen-ai/DSTraining";
import DataAnalytics from "../../Components/dataanalytics/DataAnalytics";
import AngularTraining from "../../Components/angular/AngularTraining";
import ReactTraining from "../../Components/react/ReactTraining";
import AwsDev from "../../Components/aws-dev/AwsDev";
import AzureDev from "../../Components/azure-dev/AzureDev";
import TestingTools from "../../Components/testing-tools/TestingTools";
import DigitalMarket from "../../Components/digitalmarketing/DigitalMarket";


/* ================= ROUTES MAP ================= */
const routes = {
  // MAIN
  "ourtraining": OurTraining,
  
  "courses": Individual,
  "java-fullstack-training":JavaTraining,
  "dotnet-fullstack-training":DotNetTraining,
  "python-fullstack-training":PythonTraining,
  "data-science-training":DSTraining,
  "data-analytics-training":DataAnalytics,
  "angular-training":AngularTraining,
  "react-training":ReactTraining,
  "aws-devops-training":AwsDev,
  "azure-devops-training":AzureDev,
  "testing-tools-training":TestingTools,
  "contact-us":Contact,
  "testimonials": Placement,
  "placement-preparation": PlacementPreparationPage,
  "trainer-info": Faculty,
 
  "about-us": About,
  "digital-marketing-training":DigitalMarket,

  // PORTFOLIO
  "it-training": ItTraining,
  "internship": Internship,
  "workshops": WorkShop,
  "software-development": Development,

  // BATCHES
  "offline-training": Offline,
  "online-training": Online,

  // REGISTER
  "placement-drive": PlacementRegister,
  "register-for-demo": Demo,

  // GALLERY
  "gallery": Gallerymain,
};


export default async function Page({ params }) {

 
  const { slug } = await params;

  const Component = routes[slug];

  if (!Component) {
    return notFound();
  }

  return <Component />;
}
export async function generateMetadata({ params }) {
  const { slug } = await params;   

  const path = `/${slug}`;
  const seo = seoMap[path];

  if (!seo) {
    return {
      title: "Top IT Training Institute in Hyderabad – Kukatpally / KPHB",
      description: "Page not found",
         icons: {
        icon: "/favicon.ico",
      },
    };
  }

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    icons: {
      icon: "/favicon.ico",
    },

  };
}
