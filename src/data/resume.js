import scalarHackathonImg from '../assets/scalar-hackathon.jpeg';
import rvitHackathonImg from '../assets/rvit-hackathon.jpeg';

export const resumeData = {
  header: {
    name: "Shashank M S",
    phone: "+91-7483288142",
    email: "shashupreethims@gmail.com",
    location: "Bangalore, Karnataka, India",
    links: {
      github: "https://github.com/shashankms2005",
      linkedin: "https://www.linkedin.com/in/shashank-m-s-b8757b255?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      leetcode: "https://leetcode.com/u/shashankmssp/"
    }
  },
  education: [
    {
      degree: "B.E - CSE",
      institute: "Bangalore Institute of Technology",
      score: "8.5 CGPA",
      year: "2022 - 2026"
    },
    {
      degree: "Senior Secondary",
      institute: "RNS Composite PU College",
      score: "97.16%",
      year: "2020 - 2022"
    },
    {
      degree: "Secondary",
      institute: "St. Flowers English School",
      score: "89.8%",
      year: "2011 - 2020"
    }
  ],
  experience: [
    {
      company: "IBM Cloud",
      website: "https://www.ibm.com/cloud",
      logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
      duration: "Feb 2025 - Present",
      roles: [
        {
          title: "Software Engineer",
          duration: "Aug 2025 - Present",
          points: [
            "Software Engineer in the Platform Automation Acceleration Team, building automated cloud infrastructure solutions and enterprise Terraform modules."
          ]
        },
        {
          title: "Software Engineer Intern",
          duration: "Feb 2025 - Aug 2025",
          points: [
            "Contributed to IBM Cloud's PaperCut Accessibility Initiative by fixing accessibility issues across IBM Cloud Services - App Configuration, Continuous Delivery, Schematics, Satellite, and Global Catalog.",
            "Collaborated with the Event Notifications service team to resolve CLI-related issues, improving developer experience and platform usability.",
            "Worked with the Platform Automation Acceleration team on Terraform-based automation solutions and IBM Cloud Terraform Modules.",
            "Gained hands-on experience in Cloud Computing, Infrastructure as Code (IaC), Automation, Accessibility Engineering, and DevOps practices."
          ]
        }
      ]
    },
    {
      company: "The Assigner (Remote)",
      website: "https://www.theassigner.com/",
      logo: "/assigner_logo.png",
      duration: "Nov 2024 - Feb 2025",
      roles: [
        {
          title: "Frontend Developer Intern",
          duration: "Nov 2024 - Feb 2025",
          points: [
            "Built and delivered responsive Single Page Applications and UI components using React.js, Tailwind CSS, HTML, and JavaScript, following designs in Figma to ensure pixel-perfect, production-ready implementation.",
            "Collaborated with cross-functional teams through Git and GitHub, contributing to clean, maintainable code and timely delivery of project milestones."
          ]
        }
      ]
    }
  ],
  skills: {
    languages: ["C", "C++", "Go", "JavaScript", "Python"],
    frontend: ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS", "Bootstrap", "EJS"],
    backend: ["Node.js", "Express.js", "Convex", "REST APIs", "Flask"],
    databases: ["PostgreSQL", "MongoDB"],
    tools: ["Terraform", "Git", "GitHub", "Postman", "VS Code", "Jupyter Notebook"]
  },
  projects: [
    {
      name: "SmartMail AI",
      tech: "Next.js, Tailwind CSS, Convex, OpenAI API",
      links: { 
        github: "https://github.com/shashankms2005/aiMailTemplate", 
        demo: "https://www.youtube.com/watch?v=LRi_FrR4AT8" 
      },
      points: [
        "Engineered a full-stack AI-driven SaaS to design and live-preview marketing emails using a responsive drag-and-drop builder.",
        "Used Next.js, Tailwind CSS, and Convex for real-time UI and state management.",
        "Integrated OpenAI API for layout/content suggestions, reducing manual work by 60%.",
        "Added user authentication and dashboard to manage saved templates."
      ]
    },
    {
      name: "EchoMind",
      tech: "React.js, Tailwind CSS, Flask, MongoDB, OpenCV",
      links: { 
        github: "https://github.com/shashankms2005/EchoMind", 
        demo: "https://echo-mind-gules.vercel.app", 
        video: "https://youtu.be/mRqtfUsXbl8"
      },
      points: [
        "Built a full-stack AI-powered caregiving assistant as part of a collaborative hackathon project to help families remotely monitor and support Alzheimer’s and dementia patients using smartphones.",
        "Implemented real-time memory recall, emergency detection, cognitive games, medication reminders, and geo-fencing alerts to improve patient safety.",
        "Used Flask for backend, MongoDB for scalable data handling, and React.js with Tailwind CSS for a mobile-first frontend."
      ]
    },
    {
      name: "DineSwift",
      tech: "React.js, Express.js, PostgreSQL, Stripe API",
      links: { 
        github: "https://github.com/shashankms2005/React_FoodDeliveryApp", 
        demo: "https://www.youtube.com/watch?v=3Doj-YHqZh4&t=46s" 
      },
      points: [
        "Built a scalable food ordering app with admin/user dashboards, enabling full order lifecycle management.",
        "Developed frontend with React.js, backend with Express.js, and data layer using PostgreSQL.",
        "Integrated Stripe API for secure payments with dynamic cart, checkout, and order history.",
        "Released an MVP with responsive design, real-time tracking, and role-based access control."
      ]
    }
  ],


  achievements: [
    {
      title: "2nd Place – FantomCode '25",
      org: "RV Institute of Technology and Management",
      desc: "Secured 2nd place at a 24-hour national-level offline hackathon. Selected among top 21 teams from nationwide entries for final round.",
      image: rvitHackathonImg
    },
    {
      title: "3rd Place – BuildVerse '25",
      org: "Scaler School of Technology & HackWithIndia",
      desc: "Secured 3rd place among 126 shortlisted teams from over 1900+ national entries. Participated in a 24-hour offline hackathon held in Bangalore.",
      image: scalarHackathonImg
    }
  ],
  certifications: [
    {
      name: "The Complete 2024 Web Development Bootcamp (Udemy)",
      date: "May 2024"
    }
  ]
};
