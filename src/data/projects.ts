export const projects = [
  {
    number: "01",
    title: "Stock Price Prediction & Market Simulator",
    category: "Quantitative computing",
    description:
      "A stochastic simulation engine for exploring possible market paths using Monte Carlo methods and Geometric Brownian Motion.",
    approach:
      "Uses historical volatility and drift estimates to generate simulation paths, with portfolio Value at Risk calculations.",
    implementation:
      "Designed to run 10,000+ simulations. The visual is illustrative and does not represent actual returns or predictive accuracy.",
    technologies: ["Python", "NumPy", "SciPy", "Statistics"],
    visual: "simulation",
    repository: null,
    demo: null,
  },
  {
    number: "02",
    title: "Matrix Manipulation & Linear Algebra Library",
    category: "Mathematical computing",
    description:
      "A matrix library focused on core operations and common linear algebra calculations.",
    approach:
      "Combines object-oriented design and custom data structures to work with matrix transformations.",
    implementation:
      "Includes matrix operations, determinants, inverses, and eigenvalue calculations, with attention to memory management.",
    technologies: ["C", "C++"],
    visual: "matrix",
    repository: null,
    demo: null,
  },
  {
    number: "03",
    title: "Full-Stack E-Commerce Web Application",
    category: "Software engineering",
    description:
      "A web application covering product browsing, cart management, and checkout.",
    approach:
      "Uses React and TypeScript on the frontend, Supabase for PostgreSQL and authentication, and Razorpay for payments.",
    implementation:
      "Includes server-side order creation and payment verification.",
    technologies: ["TypeScript", "JavaScript", "React", "Supabase", "Razorpay"],
    visual: "commerce",
    repository: null,
    demo: null,
  },
];
