// // assets/asset.js
// export const dummyData = [
//   {
//     id: "r1",
//     title: "Tejas — Software Engineer",
//     lastUpdated: "2025-11-28T10:15:00Z",
//     createdAt: "2025-06-02T09:00:00Z",
//     template: "classic",
//     accent_color: "#3B82F6",
//     public: false,

//     personal_info: {
//       full_name: "John Kenendy",
//       image: "https://i.redd.it/ea1hkdjnx9af1.jpeg",
//       headline: "Computer Science Undergraduate — Backend & Distributed Systems",
//       email: "tejas@example.com",
//       phone: "+91 98765 43210",
//       website: "https://tejas.dev",
//       location: "Bengaluru, India",
//       linkedin: "https://www.linkedin.com/in/tejas",
//       github: "https://github.com/tejas",
//       summary: "summary summary summary"
        
//     },

//     experience: [
//       {
//         id: "exp1",
//         company: "TechNova Labs",
//         role: "Backend Developer Intern",
//         start: "2024-06-01",
//         end: "2024-08-31",
//         currentlyWorking: false,
//         location: "Remote",
//         highlights: [
//           "Built RESTful Spring Boot services consumed by ~30k MAU.",
//           "Optimized database queries, reduced median response time by 35%.",
//           "Wrote integration tests and improved CI pipeline reliability."
//         ]
//       },
//       {
//         id: "exp2",
//         company: "CampusAI",
//         role: "SWE Intern",
//         start: "2023-12-01",
//         end: "2024-03-01",
//         currentlyWorking: false,
//         location: "Bengaluru, India",
//         highlights: [
//           "Implemented ETL pipelines for experiment telemetry.",
//           "Collaborated on feature flags and rollout strategy."
//         ]
//       }
//     ],

//     education: [
//       {
//         id: "edu1",
//         school: "Indian Institute of Technology (Example)",
//         degree: "B.Tech, Computer Science",
//         start: "2022",
//         end: "2026",
//         grade: "8.5 CGPA",
//         highlights: ["Relevant coursework: Algorithms, Distributed Systems, Databases"]
//       }
//     ],

//     // your state uses `project` (singular) so keep that key
//     project: [
//       {
//         id: "p1",
//         name: "Resume Builder (Personal Project)",
//         description:
//           "A React + Spring Boot resume builder supporting templates, exports, and realtime previews.",
//         tech: ["React", "Tailwind", "Spring Boot", "Postgres"],
//         link: "https://github.com/tejas/resume-builder"
//       }
//     ],

//     // keep `skills` array (used elsewhere)
//     skills: [
//       { id: "s1", name: "Java", level: "advanced" },
//       { id: "s2", name: "Spring Boot", level: "advanced" },
//       { id: "s3", name: "React", level: "intermediate" },
//       { id: "s4", name: "PostgreSQL", level: "intermediate" },
//       { id: "s5", name: "Docker", level: "intermediate" }
//     ]
//   },

//   {
//     id: "r2",
//     title: "Priya — Data Analyst",
//     lastUpdated: "2025-09-12T08:00:00Z",
//     createdAt: "2024-11-05T09:10:00Z",
//     template: "clean",
//     accent_color: "#10B981",
//     public: true,

//     personal_info: {
//       full_name: "Priya Sharma",
//       image: "https://i.redd.it/ea1hkdjnx9af1.jpeg",
//       headline: "Data Analyst — Forecasting & Reporting",
//       email: "priya@example.com",
//       phone: "+91 91234 56789",
//       website: "",
//       location: "Mumbai, India",
//       linkedin: "https://www.linkedin.com/in/priya-sharma",
//       github: "https://github.com/priyasharma",
//       summary:
//         "Analyst with practical experience building forecasting models and automating dashboards. Strong in Python, Pandas and data visualization."
//     },

//     experience: [
//       {
//         id: "exp1",
//         company: "InsightWorks",
//         role: "Data Analyst Intern",
//         start: "2024-01-01",
//         end: "2024-06-30",
//         currentlyWorking: false,
//         location: "Mumbai, India",
//         highlights: [
//           "Automated weekly reporting pipeline reducing manual effort by 70%.",
//           "Built forecasting models achieving 92% accuracy on holdout."
//         ]
//       }
//     ],

//     education: [
//       {
//         id: "edu1",
//         institute: "University of Mumbai",
//         degree: "B.Sc. Statistics",
//         start: "2020",
//         end: "2023",
//         grade: "First Class",
//         highlights: []
//       }
//     ],

//     project: [
//       {
//         id: "p1",
//         name: "Sales Forecast Dashboard",
//         description: "End-to-end forecasting and visualization of sales for a mid-sized retailer.",
//         tech: ["Python", "Pandas", "Plotly", "Airflow"],
//         link: ""
//       }
//     ],

//     skills: [
//       { id: "s1", name: "Python", level: "advanced" },
//       { id: "s2", name: "Pandas", level: "advanced" },
//       { id: "s3", name: "Tableau", level: "intermediate" }
//     ]
//   },

//   {
//     id: "r3",
//     title: "Aisha — Product Designer",
//     lastUpdated: "2025-07-01T12:30:00Z",
//     createdAt: "2024-08-15T17:40:00Z",
//     template: "minimalist",
//     accent_color: "#EF4444",
//     public: false,

//     personal_info: {
//       full_name: "Aisha Khan",
//       image: "https://i.redd.it/ea1hkdjnx9af1.jpeg",
//       headline: "UI/UX Designer focused on product usability",
//       email: "aisha@example.com",
//       phone: "",
//       website: "https://aishadesigns.com",
//       location: "Delhi, India",
//       linkedin: "",
//       github: "",
//       summary:
//         "Designer who prioritizes accessibility and user research in fast-moving product teams. Comfortable running usability tests and rapid prototyping."
//     },

//     experience: [
//       {
//         id: "exp1",
//         company: "PixelForge Studio",
//         role: "Product Designer",
//         start: "2023-03-01",
//         end: "2024-10-01",
//         currentlyWorking: false,
//         location: "Delhi, India",
//         highlights: [
//           "Led redesign of onboarding flow improving conversion by 18%.",
//           "Conducted usability tests with 50+ participants."
//         ]
//       }
//     ],

//     education: [
//       {
//         id: "edu1",
//         school: "National Institute of Design (Example)",
//         degree: "Diploma in Interaction Design",
//         start: "2021",
//         end: "2023",
//         grade: "",
//         highlights: []
//       }
//     ],

//     project: [
//       {
//         id: "p1",
//         name: "Onboarding Redesign",
//         description: "End-to-end redesign of onboarding for a mobile app; improved activation metrics.",
//         tech: ["Figma", "UserTesting"],
//         link: ""
//       }
//     ],

//     skills: [
//       { id: "s1", name: "Figma", level: "advanced" },
//       { id: "s2", name: "Prototyping", level: "advanced" },
//       { id: "s3", name: "User Research", level: "intermediate" }
//     ]
//   }
// ];

// export default dummyData;





// assets/asset.js
export const dummyData = [
  {
    id: "r1",
    title: "Tejas — Software Engineer",
    lastUpdated: "2025-11-28T10:15:00Z",
    createdAt: "2025-06-02T09:00:00Z",
    template: "classic",
    accent_color: "#3B82F6",
    public: false,

    personal_info: {
      full_name: "John Kenendy",
      firstName: "John",
      lastName: "Kenendy",
      image: "https://i.redd.it/ea1hkdjnx9af1.jpeg",
      headline: "Computer Science Undergraduate — Backend & Distributed Systems",
      email: "tejas@example.com",
      phone: "+91 98765 43210",
      website: "https://tejas.dev",
      location: "Bengaluru, India",
      address: "Bengaluru, India",
      linkedin: "https://www.linkedin.com/in/tejas",
      github: "https://github.com/tejas",
      summary: "Highly motivated Computer Science undergraduate specializing in backend development and distributed systems. Proven ability to design, implement, and optimize scalable RESTful services using Spring Boot and Java."
    },

    experience: [
      {
        id: "exp1",
        company: "TechNova Labs",
        position: "Backend Developer Intern",
        start_date: "2024-06-01",
        end_date: "2024-08-31",
        is_current: false,
        location: "Remote",
        description: "Focused on high-performance API development.",
        highlights: [
          "Built RESTful Spring Boot services consumed by ~30k MAU.",
          "Optimized database queries, reduced median response time by 35%.",
          "Wrote integration tests and improved CI pipeline reliability."
        ]
      },
      {
        id: "exp2",
        company: "CampusAI",
        position: "SWE Intern",
        start_date: "2023-12-01",
        end_date: "2024-03-01",
        is_current: false,
        location: "Bengaluru, India",
        description: "Worked on data pipelines and feature rollout strategies.",
        highlights: [
          "Implemented ETL pipelines for experiment telemetry.",
          "Collaborated on feature flags and rollout strategy."
        ]
      }
    ],

    education: [
      {
        id: "edu1",
        institution: "Indian Institute of Technology",
        degree: "B.Tech",
        field: "Computer Science",
        start_date: "2022-01-01",
        end_date: "2026-05-01",
        graduation_date: "2026-05",
        gpa: "8.5 CGPA",
      }
    ],

    project: [
      {
        id: "p1",
        name: "Resume Builder (Personal Project)",
        description: "A React + Spring Boot resume builder supporting templates, exports, and realtime previews.",
        tech: ["React", "Tailwind", "Spring Boot", "Postgres"],
        link: "https://github.com/tejas/resume-builder"
      }
    ],

    // UPDATED: Now a simple array of strings to match your original SkillsForm
    skills: [
      "Java",
      "Spring Boot",
      "React",
      "PostgreSQL",
      "Docker"
    ]
  },

  {
    id: "r2",
    title: "Priya — Data Analyst",
    lastUpdated: "2025-09-12T08:00:00Z",
    createdAt: "2024-11-05T09:10:00Z",
    template: "clean",
    accent_color: "#10B981",
    public: true,

    personal_info: {
      full_name: "Priya Sharma",
      firstName: "Priya",
      lastName: "Sharma",
      image: "https://i.redd.it/ea1hkdjnx9af1.jpeg",
      headline: "Data Analyst — Forecasting & Reporting",
      email: "priya@example.com",
      phone: "+91 91234 56789",
      website: "",
      location: "Mumbai, India",
      address: "Mumbai, India",
      linkedin: "https://www.linkedin.com/in/priya-sharma",
      github: "https://github.com/priyasharma",
      summary: "Analyst with practical experience building forecasting models and automating dashboards. Strong in Python, Pandas and data visualization."
    },

    experience: [
      {
        id: "exp1",
        company: "InsightWorks",
        position: "Data Analyst Intern",
        start_date: "2024-01-01",
        end_date: "2024-06-30",
        is_current: false,
        location: "Mumbai, India",
        description: "Handled reporting automation and predictive modeling.",
        highlights: [
          "Automated weekly reporting pipeline reducing manual effort by 70%.",
          "Built forecasting models achieving 92% accuracy on holdout."
        ]
      }
    ],

    education: [
      {
        id: "edu1",
        institution: "University of Mumbai", // Changed from 'institute'
        degree: "B.Sc.",
        field: "Statistics", // Split from degree
        start_date: "2020-06-01",
        end_date: "2023-05-01",
        graduation_date: "2023-05",
        gpa: "First Class", // Mapped from 'grade'
        highlights: []
      }
    ],

    project: [
      {
        id: "p1",
        name: "Sales Forecast Dashboard",
        description: "End-to-end forecasting and visualization of sales for a mid-sized retailer.",
        tech: ["Python", "Pandas", "Plotly", "Airflow"],
        link: ""
      }
    ],

    skills: [
      { id: "s1", name: "Python", level: "advanced" },
      { id: "s2", name: "Pandas", level: "advanced" },
      { id: "s3", name: "Tableau", level: "intermediate" }
    ]
  },

  {
    id: "r3",
    title: "Aisha — Product Designer",
    lastUpdated: "2025-07-01T12:30:00Z",
    createdAt: "2024-08-15T17:40:00Z",
    template: "minimalist",
    accent_color: "#EF4444",
    public: false,

    personal_info: {
      full_name: "Aisha Khan",
      firstName: "Aisha",
      lastName: "Khan",
      image: "https://i.redd.it/ea1hkdjnx9af1.jpeg",
      headline: "UI/UX Designer focused on product usability",
      email: "aisha@example.com",
      phone: "",
      website: "https://aishadesigns.com",
      location: "Delhi, India",
      address: "Delhi, India",
      linkedin: "",
      github: "",
      summary: "Designer who prioritizes accessibility and user research in fast-moving product teams. Comfortable running usability tests and rapid prototyping."
    },

    experience: [
      {
        id: "exp1",
        company: "PixelForge Studio",
        position: "Product Designer",
        start_date: "2023-03-01",
        end_date: "2024-10-01",
        is_current: false,
        location: "Delhi, India",
        description: "Lead designer for mobile onboarding experiences.",
        highlights: [
          "Led redesign of onboarding flow improving conversion by 18%.",
          "Conducted usability tests with 50+ participants."
        ]
      }
    ],

    education: [
      {
        id: "edu1",
        institution: "National Institute of Design", // Changed from 'school'
        degree: "Diploma",
        field: "Interaction Design",
        start_date: "2021-01-01",
        end_date: "2023-12-01",
        graduation_date: "2023-12",
        gpa: "",
        highlights: []
      }
    ],

    project: [
      {
        id: "p1",
        name: "Onboarding Redesign",
        description: "End-to-end redesign of onboarding for a mobile app; improved activation metrics.",
        tech: ["Figma", "UserTesting"],
        link: ""
      }
    ],

    skills: [
      { id: "s1", name: "Figma", level: "advanced" },
      { id: "s2", name: "Prototyping", level: "advanced" },
      { id: "s3", name: "User Research", level: "intermediate" }
    ]
  }
];

export default dummyData;