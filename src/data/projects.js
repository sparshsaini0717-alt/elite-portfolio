/**
 * ==============================================================================
 * PROJECTS DATA CONFIGURATION - SPARSH SAINI
 * ==============================================================================
 */

export const projectsCategories = ["All", "Full-Stack", "Web Applications", "Data & Analytics"];

export const projectsData = [
  {
    id: "student-management-system",
    title: "Academic Management System",
    category: "Full-Stack",
    featured: true,
    date: "2026",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop",
    shortDescription: "Developed a full-stack Academic Management System with separate Admin, Teacher, and Student portals.",
    techStack: ["Python", "HTML", "CSS", "JavaScript", "Node.js", "MySQL"],
    githubUrl: "https://github.com/sparshsaini0717-alt/Academic-Dashboard.git", // Replace with your repository link
    liveDemoUrl: "https://example.com/student-management-system", // Replace with your live demo link
    metrics: ["Role-Based Access", "Secure Auth", "CRUD Operations"],
    caseStudy: {
      overview: "A comprehensive full-stack management solution designed to streamline academic operations across Admin, Teacher, and Student roles with database persistence.",
      keyFeatures: [
        "Admin Dashboard for institutional oversight",
        "Teacher Dashboard for grading & attendance",
        "Student Dashboard for viewing academic records",
        "Secure User Authentication & Session Management",
        "Full CRUD Operations for student & course records",
        "Relational Database Integration with MySQL",
        "Real-time Search & Filtering Functionality"
      ],
      challenges: [
        "Designing granular role-based access control across Admin, Teacher, and Student workflows",
        "Optimizing relational schema in MySQL for fast student search queries"
      ],
      solutions: [
        "Implemented middleware authentication checks for distinct portal routes",
        "Indexed foreign keys and applied parameterized SQL queries to prevent injection"
      ]
    }
  },
  {
    id: "sales-dashboard",
    title: "Interactive Sales Dashboard",
    category: "Data & Analytics",
    featured: true,
    date: "2026",
    rating: 4.88,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    shortDescription: "Developed an interactive Sales Dashboard for visualizing and analyzing sales data of multiple companies using charts and graphs.",
    techStack: ["Python", "HTML", "CSS", "JavaScript", "Node.js", "MySQL"],
    githubUrl: "https://github.com/sparshsaini0717-alt/TravelSIM-Analytics", // Replace with your repository link
    liveDemoUrl: "https://example.com/sales-dashboard", // Replace with your live demo link
    metrics: ["Data Visualization", "Sales Analytics", "Responsive UI"],
    caseStudy: {
      overview: "An analytical dashboard web app built to aggregate revenue metrics, company performance benchmarks, and monthly sales trends.",
      keyFeatures: [
        "Interactive analytics dashboard UI",
        "Sales Trend Analysis over temporal ranges",
        "Rich Data Visualization with dynamic charts & graphs",
        "Company-wise performance breakdown",
        "Monthly Sales Reports generation",
        "Fully Responsive Layout across mobile & desktop"
      ],
      challenges: [
        "Rendering dynamic chart visualizations from live backend SQL data feeds cleanly"
      ],
      solutions: [
        "Utilized client-side charting libraries coupled with Node.js REST API endpoints to fetch structured aggregations"
      ]
    }
  }
];
