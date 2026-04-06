// This file contains all your portfolio data in one place
// If you want to update anything — just update it here
// and it automatically updates everywhere on the portfolio

export const personalInfo = {
  name: "Dhanush Aadhan T",
  title: "Frontend Developer",
  subtitle: "React Developer",
  email: "dhanushaadhan@gmail.com",
  github: "https://github.com/DhanushAadhan",
  linkedin: "https://www.linkedin.com/in/dhanush-aadhan",
  about: "Detail-oriented Frontend Developer focused on building scalable, responsive, and high-performance web interfaces using React and modern web technologies.",
  location: "Chennai, Tamil Nadu",
  available: true,
  // available true shows green dot "Open to Work" badge
}

export const education = [
  {
    id: 1,
    degree: "Bachelor of Technology",
    field: "Computer Science and Engineering (AI)",
    institution: "Bharath University",
    association: "In association with IBM",
    year: "2025",
    icon: "🎓",
  },
  {
    id: 2,
    degree: "Python Full Course",
    field: "Python Programming",
    institution: "Besant Technologies",
    association: "Chennai",
    year: "2025",
    icon: "🐍",
  },
]

export const skills = [
  // Frontend
  { name: "HTML5", icon: "🌐", category: "Frontend", level: 90 },
  { name: "CSS3", icon: "🎨", category: "Frontend", level: 85 },
  { name: "JavaScript", icon: "⚡", category: "Frontend", level: 80 },
  { name: "React.js", icon: "⚛️", category: "Frontend", level: 82 },
  // Styling
  { name: "Tailwind CSS", icon: "💨", category: "Styling", level: 85 },
  { name: "Bootstrap", icon: "🅱️", category: "Styling", level: 80 },
  // Tools
  { name: "Git", icon: "📦", category: "Tools", level: 75 },
  { name: "GitHub", icon: "🐙", category: "Tools", level: 75 },
  { name: "Vite", icon: "⚡", category: "Tools", level: 78 },
  { name: "VS Code", icon: "💻", category: "Tools", level: 90 },
  // Other
  { name: "Python", icon: "🐍", category: "Other", level: 72 },
  { name: "Responsive Design", icon: "📱", category: "Other", level: 85 },
]

export const projects = [
  {
    id: 1,
    title: "Employee Management System",
    description: "A full CRUD application to manage employees with add, edit, delete and undo delete features. Built with React, Context API, LocalStorage and Recharts for data visualization.",
    techStack: ["React.js", "Tailwind CSS", "Recharts", "React Router", "Context API", "LocalStorage"],
    liveLink: "https://employee-management-system-nu-taupe.vercel.app",
    githubLink: "https://github.com/DhanushAadhan/employee-management-system",
    icon: "👥",
    color: "from-blue-600 to-blue-800",
    features: [
      "Add, Edit, Delete employees",
      "Undo Delete with toast notification",
      "Search and filter by department",
      "Bar chart and Pie chart with Recharts",
      "Data persists with LocalStorage",
    ],
  },
  {
    id: 2,
    title: "SaaS Landing Page + Dashboard",
    description: "A complete SaaS product with a marketing landing page and a business analytics dashboard. Features multiple charts, customer management and settings.",
    techStack: ["React.js", "Vite", "Tailwind CSS", "Recharts", "React Router", "Nested Routing"],
    liveLink: "https://saas-landing-dashboard-six.vercel.app",
    githubLink: "https://github.com/DhanushAadhan/saas-landing-dashboard",
    icon: "📊",
    color: "from-purple-600 to-purple-800",
    features: [
      "Landing page with 6 sections",
      "Dashboard with 4 pages",
      "Bar, Line and Donut charts",
      "Customer table with search",
      "Settings with toggle switches",
    ],
  },
  {
    id: 3,
    title: "E-Commerce Store",
    description: "A fully functional ecommerce store with product listing, search, filter, sort, product detail page and cart management using useReducer and LocalStorage.",
    techStack: ["React.js", "Vite", "Tailwind CSS", "React Router", "useReducer", "Context API"],
    liveLink: "https://e-commerce-store-seven-theta.vercel.app",
    githubLink: "https://github.com/DhanushAadhan/e-commerce-store",
    icon: "🛒",
    color: "from-pink-600 to-pink-800",
    features: [
      "Product search and category filter",
      "Sort by price and rating",
      "Product detail with quantity selector",
      "Cart with order summary",
      "Free delivery threshold logic",
    ],
  },
]