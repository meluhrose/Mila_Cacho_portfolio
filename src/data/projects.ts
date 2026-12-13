import type { Project } from "../types/project";

import bubblesImage from "../assets/projects/bubbles-css-framework.png";
import onlineShopImage from "../assets/projects/online-shop-jsframeworks.png";
import holidazeImage from "../assets/projects/holidaze-project-exam-2.png";

export const projects: Project[] = [
  {
    id: "bubbles",
    title: "Bubbles",
    category: "CSS Frameworks",

    shortDescription:
      "A playful and responsive social media interface built with HTML and Tailwind CSS.",

    description:
      "Bubbles is a social media interface developed as part of my CSS Frameworks course assignment. The project focuses on responsive design, reusable component styling and consistent visual elements using Tailwind CSS. The application includes login, registration, profile and social feed pages.",

    image: bubblesImage,
    imageAlt: "Bubbles social media application interface",
    imageCaption: "Bubbles featuring its updated bubble inspired design.",

    technologies: ["HTML", "CSS", "Tailwind CSS"],

    features: [
      "Responsive login and registration pages",
      "Social media feed interface",
      "User profile page",
      "Reusable form and card styling",
      "Navigation bar with responsive design",
    ],

    improvements: [
      "Introduced a bubble-inspired colour palette and bubble background elements.",
      "Created reusable Tailwind CSS component classes.",
      "Improved responsive layouts and styling components.",
      "Improved semantic HTML and form accessibility.",
    ],

    liveUrl: "https://meluhrose.github.io/CSS_Frameworks/",
    githubUrl: "https://github.com/meluhrose/CSS_Frameworks#readme",
  },

  {
    id: "online-shop",
    title: "Online Shop",
    category: "JavaScript Frameworks",

    shortDescription:
      "A responsive e-commerce application featuring product browsing, search, sorting and shopping cart functionality.",

    description:
      "Online Shop is an e-commerce application developed using Next.js, React and TypeScript. The application retrieves product information from a REST API and allows users to browse products, view product details, manage their shopping cart and complete a simulated checkout process.",

    image: onlineShopImage,
    imageAlt: "Online Shop e-commerce product interface",
    imageCaption: "Online Shop showcasing its product browsing experience.",

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "REST API",
    ],

    features: [
      "Product browsing and individual product pages",
      "Product search and sorting",
      "Shopping cart management",
      "Simulated checkout process",
      "Contact form with validation",
    ],

    improvements: [
      "Implemented a reusable product image component with fallback handling.",
      "Improved the contact page layout and responsiveness.",
      "Introduced reusable Tailwind CSS form and button styles.",
      "Improved styling and maintainability.",
    ],

    liveUrl: "https://meluhrose.github.io/JSFrameworks_ca/",
    githubUrl: "https://github.com/meluhrose/JSFrameworks_ca#readme",
  },

  {
    id: "holidaze",
    title: "Holidaze",
    category: "Semester Project 2",

    shortDescription:
      "A modern accommodation booking platform with interactive booking features and dedicated role-based dashboards.",

    description:
      "Holidaze is a responsive accommodation booking platform developed using React, TypeScript and Bootstrap. Integrated with the Noroff Holidaze API, the application allows customers to discover and book accommodation while providing venue managers with tools to manage their properties and associated bookings.",

    image: holidazeImage,
    imageAlt: "Holidaze accommodation booking platform",
    imageCaption:
      "Holidaze showcasing its warm and inviting accommodation booking experience.",

    technologies: [
      "React",
      "TypeScript",
      "Bootstrap",
      "React Router",
      "REST API",
      "Vite",
    ],

    features: [
      "Venue browsing and search",
      "Interactive availability calendar",
      "Multi-step booking process",
      "Role-based authentication",
      "Customer and venue manager dashboards",
      "Venue creation, editing and deletion",
      "Booking management and cancellation",
    ],

    improvements: [
      "Introduced current, upcoming and completed booking categories.",
      "Improved chronological booking sorting.",
      "Reorganised the venue manager booking overview.",
      "Improved booking status across both customer and venue manager dashboards.",
      "Refactored dashboard components to improve maintainability.",
    ],

    liveUrl: "https://holidaze-pe-2-eight.vercel.app/",
    githubUrl: "https://github.com/meluhrose/Holidaze-PE2#readme",
  },
];
