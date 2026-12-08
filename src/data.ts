export const experience = [{
  role: "Software Engineer Intern", company: "IIT Delhi", guide: "Guided by Prof. Sudeep Narayan Banerjee",
  project: "IntelliHire — Hybrid Explainable AI Job Recommendation Platform", duration: "May ’26 — Jul ’26",
  certificate: "https://drive.google.com/file/d/1k8Wikr4qpmYn8ePNe_V96kpke0iK2Ekd/view?usp=sharing",
  points: [
    "Architected IntelliHire, an explainable AI job-recommendation platform, on 8 Spring Boot microservices with Eureka discovery and an API Gateway, securing access via JWT/OAuth2 with Redis-backed brute-force protection.",
    "Engineered a hybrid ML pipeline using FastAPI, PyTorch and Sentence-Transformers, fusing 3 weighted signals (semantic similarity, skill match and a trained prediction score) into one explainable result.",
    "Instrumented centralized observability with Grafana, Loki and Promtail across 6 microservices, building LogQL dashboards for cross-service errors, security events and AI activity, and orchestrated the stack via Docker Compose across 5 configuration layers.",
    "Built the full React 19 frontend with 3 role-based portals and owned end-to-end delivery across 4 project phases: requirement analysis, technical documentation, deployment and cost evaluation, and live demos."
  ], tech: ["Spring Boot", "Spring Cloud", "FastAPI", "PyTorch", "Sentence-Transformers", "React 19", "JWT / OAuth2", "Redis", "Grafana", "Loki", "Promtail", "Docker Compose"]
}];

export const projects = [
  { title: "MicroGuard AI", number: "01", category: "ARCHITECTURE RISK ANALYZER", desc: "An AI-powered platform that analyzes microservice architectures, surfaces system risks and recommends practical improvements.", repo: "https://github.com/Yayati7/MicroGuardAI", live: "", points: [
    "Designed a cloud-native microservices architecture in Java and Spring Boot with Spring Cloud (Eureka, Config Server, API Gateway), securing service communication through OAuth2 via Keycloak.",
    "Implemented an event-driven AI pipeline using Apache Kafka and the Mistral API for automated architecture risk analysis, caching results in MongoDB to cut redundant LLM calls.",
    "Developed an Angular (TypeScript) frontend with Google SSO, live analysis results and per-user history in PostgreSQL, and deployed the full system on GCP with Docker Compose behind an Nginx reverse proxy."
  ], tech: ["Java", "Spring Boot", "Spring Cloud", "Kafka", "Mistral API", "Keycloak", "Angular", "MongoDB", "PostgreSQL", "Docker Compose", "Nginx", "GCP"], date: "Mar ’26" },
  { title: "MeetNest", number: "02", category: "REAL-TIME VIDEO CONFERENCING", desc: "A secure video conferencing app with live video, audio, chat and screen sharing, powered by peer-to-peer WebRTC mesh and Socket.IO signaling.", repo: "https://github.com/Yayati7/MeetNest", live: "https://meetnestfrontend.onrender.com/", points: [
    "Created a low-latency P2P conferencing platform using WebRTC and Socket.IO room-based signaling, supporting multi-participant video, audio, chat and screen sharing.",
    "Modeled MongoDB schemas for rooms, participants and chat history, and secured room access with JWT-based authentication.",
    "Automated CI/CD with GitHub Actions, shipping Docker Compose builds to AWS EC2."
  ], tech: ["MERN", "WebRTC", "Socket.IO", "JWT", "GitHub Actions", "Docker Compose", "AWS EC2"], date: "Dec ’25" },
  { title: "WanderLust", number: "03", category: "FULL STACK · GEO DATA", desc: "A travel discovery app for exploring and managing destinations, with geospatial visualizations and dynamic listing workflows.", repo: "https://github.com/Yayati7/WanderLust", live: "https://wanderlust-r0x5.onrender.com/listings", tech: ["Node.js", "Express", "MongoDB", "Mapbox", "Kafka"], date: "Jun ’25" },
  { title: "MedCare", number: "04", category: "PRODUCT · DASHBOARDS", desc: "A responsive hospital management dashboard for tracking doctors, patients and diagnostics with dynamic filtering and reusable admin workflows.", repo: "https://github.com/Yayati7/MedCare", live: "https://med-care-db.vercel.app/", tech: ["React", "TypeScript", "shadcn/ui", "Tailwind CSS"], date: "Apr ’25" }
];

export const skills = {
  "Languages & CS core": ["Java", "C++", "C", "Python", "JavaScript", "TypeScript", "DSA", "OOP", "Operating Systems", "Computer Networks"],
  "Backend & cloud": ["Spring Boot", "Spring Cloud (Eureka, Config Server, API Gateway)", "Microservices", "REST APIs", "Node.js", "Express", "Apache Kafka", "JWT", "OAuth2", "Keycloak", "Redis", "AWS EC2", "GCP"],
  "Frontend & real-time": ["React 19", "Angular", "WebRTC", "Socket.IO"],
  "AI / ML & data": ["Generative AI", "LLMs", "Mistral API", "FastAPI", "PyTorch", "Sentence-Transformers", "PostgreSQL", "MongoDB"],
  "DevOps & tools": ["Docker", "Docker Compose", "Nginx", "GitHub Actions (CI/CD)", "Grafana", "Loki", "Promtail", "LogQL", "Git"]
};

export const certifications = [
  { title: "Softway LOVE X AI Hackathon", issuer: "Softway", year: "Top 10 of 106 teams", status: "★ Achievement", link: "https://drive.google.com/file/d/1wsuw3mAj_euw8z2FeLMp5JJPCAYkciOX/view?usp=sharing" },
  { title: "Data Structures & Algorithms", issuer: "Apna College", year: "2026", status: "✓ Completed", link: "https://drive.google.com/file/d/118pHBODUzj6r5SzVuS_9tWcymqizTxNW/view" },
  { title: "Web Development", issuer: "Apna College", year: "2025", status: "✓ Completed", link: "https://drive.google.com/file/d/1U0fY5IaTU8N_WdhJpsjpdW0jC-3JC6Nk/view" },
  { title: "Coding Interview Preparation", issuer: "Coursera", year: "2025", status: "✓ Completed", link: "https://coursera.org/share/3daa7224658236bf1ee8b6e9f4112e98" },
  { title: "Data Structures", issuer: "Coursera", year: "2024", status: "✓ Completed", link: "https://coursera.org/share/8b4b9cc7370203cd72f4fb30a586d14a" }
];

export const education = [
  { institution: "Manipal Institute of Technology, Bengaluru", degree: "B.Tech · Computer Science and Engineering (Core)", grade: "CGPA: 7.03", duration: "2023 — 2027 (expected)" },
  { institution: "Sri Venkateshwar International School", degree: "CBSE · Class XII", grade: "Aggregate: 90%", duration: "2021 — 2022" },
  { institution: "Sri Venkateshwar International School", degree: "CBSE · Class X", grade: "Aggregate: 90%", duration: "2019 — 2020" }
];
