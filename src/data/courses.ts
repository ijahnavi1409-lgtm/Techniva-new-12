export type CourseCategory = 'All Programs' | 'AI & Security' | 'Core Languages' | 'Full Stack' | 'Data & Systems' | 'Career Readiness';

export type CourseLevel = 'Beginner' | 'Intermediate' | 'All Levels';

export interface CourseModule {
  weekRange: string;
  title: string;
  summary: string;
  topics: string[];
}

export interface CourseInstructor {
  name: string;
  role: string;
  background: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  category: Exclude<CourseCategory, 'All Programs'>;
  level: CourseLevel;
  durationWeeks: number;
  hoursPerWeek: number;
  format: string;
  nextCohort: string;
  imageUrl: string;
  imageAlt: string;
  summary: string;
  overview: string;
  tools: string[];
  capstones: string[];
  outcomes: string[];
  instructor: CourseInstructor;
  modules: CourseModule[];
}

export interface MethodologyStage {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  weeklyRhythm: string;
  deliverable: string;
  sampleLabel: string;
  sampleCode: string;
  linkedCourseId: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const COURSES: Course[] = [
  {
    id: 'generative-ai',
    code: 'SN-101',
    title: 'Generative AI',
    shortTitle: 'Generative AI',
    category: 'AI & Security',
    level: 'Intermediate',
    durationWeeks: 14,
    hoursPerWeek: 10,
    format: '100% Online',
    nextCohort: 'Feb 17, 2027',
    imageUrl: '/src/assets/images/catalog_genai_prism_1798535393703.jpg',
    imageAlt: 'Sculptural smoked glass neural network prism glowing with cyan optical filaments above dark basalt',
    summary:
      'Design, fine-tune, evaluate, and ship production LLM pipelines, multimodal systems, and retrieval-augmented applications.',
    overview:
      'Move past surface-level prompt demos to engineer dependable generative systems. You will implement vector retrieval, structured tool calling, systematic evaluation harnesses, and cost-aware inference services ready for real users.',
    tools: ['Python', 'PyTorch', 'Transformers', 'Vector Databases', 'FastAPI', 'Evaluation Harnesses'],
    capstones: [
      'Domain-grounded RAG research assistant with citation verification and latency budgets',
      'Multi-step workflow agent with deterministic tool schemas and human-in-the-loop review',
      'Automated regression benchmark comparing prompt, context, and model variants'
    ],
    outcomes: [
      'Architect hybrid search and chunking pipelines with measurable retrieval recall',
      'Run structured evals to diagnose hallucinations, drift, and schema violations',
      'Deploy streaming multimodal APIs with token metering and guardrails'
    ],
    instructor: {
      name: 'Ram Mohan Midde',
      role: 'CEO – SkillNiva',
      background: 'Leading Generative AI instruction, practical systems design, and hands-on online mentoring at SKILLNIVA.'
    },
    modules: [
      {
        weekRange: 'Weeks 1–3',
        title: 'Foundations of Modern Language & Multimodal Models',
        summary: 'Tokenization, attention mechanics, embeddings, and disciplined prompt engineering.',
        topics: ['Transformer architecture intuition', 'Structured JSON outputs', 'Temperature & sampling control']
      },
      {
        weekRange: 'Weeks 4–7',
        title: 'Retrieval-Augmented Generation & Memory',
        summary: 'Build accurate, verifiable knowledge systems over messy enterprise documents.',
        topics: ['Semantic & hybrid BM25 indexing', 'Reranking pipelines', 'Document parsing & citation grounding']
      },
      {
        weekRange: 'Weeks 8–10',
        title: 'Tool Calling, Agents & Fine-Tuning',
        summary: 'Orchestrate multi-step reasoning workflows and adapt open-weights models.',
        topics: ['Function-calling contracts', 'LoRA & QLoRA fine-tuning workflows', 'State machines & retry safety']
      },
      {
        weekRange: 'Weeks 11–14',
        title: 'Evaluation, Safety & Production Deployment',
        summary: 'Ship reliable AI products with measurable quality, latency, and cost ceilings.',
        topics: ['Offline & online evaluation sets', 'Prompt-injection mitigation', 'Observability & capstone defense']
      }
    ]
  },
  {
    id: 'c-cpp-programming',
    code: 'SN-102',
    title: 'C & C++ Programming',
    shortTitle: 'C & C++',
    category: 'Core Languages',
    level: 'All Levels',
    durationWeeks: 14,
    hoursPerWeek: 9,
    format: '100% Online',
    nextCohort: 'Feb 24, 2027',
    imageUrl: '/src/assets/images/course_cpp_programming_1798384913586.jpg',
    imageAlt: 'Systems developer workstation with low-level C++ memory code, mechanical keyboard, and microcontroller board',
    summary:
      'Build rock-solid mastery over memory management, pointers, modern C++20, data structures, and performance-critical systems code.',
    overview:
      'Understand how software truly executes on hardware. Starting from clean procedural C and advancing through modern C++20 abstractions, you will write leak-free, cache-friendly, concurrent software with profiling tools used in systems engineering.',
    tools: ['C17', 'C++20', 'GCC / Clang', 'CMake', 'GDB & Valgrind', 'Sanitizers'],
    capstones: [
      'Custom memory-pooled HTTP static file server with zero external dependencies',
      'Embedded-style sensor telemetry ring buffer and binary protocol parser',
      'Benchmarking suite analyzing cache locality across custom hash table designs'
    ],
    outcomes: [
      'Reason accurately about stack, heap, ownership, move semantics, and RAII',
      'Debug segfaults, race conditions, and memory leaks with GDB and AddressSanitizer',
      'Implement core data structures and graph algorithms from scratch'
    ],
    instructor: {
      name: 'Ram Mohan Midde',
      role: 'CEO – SkillNiva',
      background: 'Guiding learners through C & C++ foundations, memory mechanics, and systems programming labs at SKILLNIVA.'
    },
    modules: [
      {
        weekRange: 'Weeks 1–3',
        title: 'C Foundations & Memory Mechanics',
        summary: 'Control flow, pointer arithmetic, arrays, structs, and manual heap discipline.',
        topics: ['Stack frames & pointers', 'Dynamic allocation safely', 'File I/O & compilation pipeline']
      },
      {
        weekRange: 'Weeks 4–7',
        title: 'Modern C++20 & Object Design',
        summary: 'Move seamlessly from C into expressive, zero-overhead abstractions.',
        topics: ['RAII & smart pointers', 'Move semantics & templates', 'STL containers & ranges']
      },
      {
        weekRange: 'Weeks 8–10',
        title: 'Data Structures, Algorithms & Complexity',
        summary: 'Implement and benchmark classic structures with hardware awareness.',
        topics: ['Trees, heaps & hash maps', 'Graph traversal & shortest path', 'Profiling & cache optimization']
      },
      {
        weekRange: 'Weeks 11–14',
        title: 'Concurrency, Sockets & Systems Capstone',
        summary: 'Ship multithreaded networked programs with sanitizer verification.',
        topics: ['Threads, mutexes & atomics', 'POSIX TCP sockets', 'CMake packaging & capstone review']
      }
    ]
  },
  {
    id: 'java-programming',
    code: 'SN-103',
    title: 'Java Programming',
    shortTitle: 'Java',
    category: 'Core Languages',
    level: 'Beginner',
    durationWeeks: 12,
    hoursPerWeek: 9,
    format: '100% Online',
    nextCohort: 'Mar 3, 2027',
    imageUrl: '/src/assets/images/catalog_java_isometric_1798535393379.jpg',
    imageAlt: 'Isometric 3D technical render of modular titanium and frosted glass enterprise microservices linked by cyan conduits',
    summary:
      'Master object-oriented architecture, Java 21 concurrency, Spring Boot microservices, testing, and enterprise backend delivery.',
    overview:
      'Designed for aspiring backend engineers and computer science graduates preparing for production engineering roles. You will transition from clean Java fundamentals to designing resilient REST APIs, database-backed services, and automated test suites.',
    tools: ['Java 21', 'Spring Boot 3', 'Maven', 'JUnit 5', 'PostgreSQL', 'Docker'],
    capstones: [
      'Multi-role order and inventory microservice with transactional consistency',
      'JWT-secured student portal REST API with full integration test coverage',
      'Containerized Spring Boot service deployed with health checks and structured logs'
    ],
    outcomes: [
      'Model maintainable business domains using clean OOP and SOLID principles',
      'Build RESTful backend services using Spring Boot, Spring Data JPA, and DTO contracts',
      'Write reliable unit and integration tests using JUnit 5 and Mockito'
    ],
    instructor: {
      name: 'Ram Mohan Midde',
      role: 'CEO – SkillNiva',
      background: 'Teaching core Java, object-oriented architecture, and backend application development at SKILLNIVA.'
    },
    modules: [
      {
        weekRange: 'Weeks 1–3',
        title: 'Core Java & Object-Oriented Thinking',
        summary: 'Build fluency with strongly typed design, classes, interfaces, and collections.',
        topics: ['Encapsulation, inheritance & records', 'Collections framework & generics', 'Exception design & streams']
      },
      {
        weekRange: 'Weeks 4–6',
        title: 'JVM Internals, Concurrency & Testing',
        summary: 'Write thread-safe, testable applications ready for team codebases.',
        topics: ['Virtual threads & executors', 'Memory & garbage collection basics', 'JUnit 5 & Mockito test suites']
      },
      {
        weekRange: 'Weeks 7–9',
        title: 'Spring Boot & RESTful Service Engineering',
        summary: 'Construct clean APIs with validation, persistence, and layered architecture.',
        topics: ['Dependency injection & controllers', 'Spring Data JPA & migrations', 'Authentication & error contracts']
      },
      {
        weekRange: 'Weeks 10–12',
        title: 'Dockerization, Observability & Capstone',
        summary: 'Package, document, and ship an end-to-end backend system.',
        topics: ['OpenAPI documentation', 'Docker multi-stage builds', 'Logging, metrics & final defense']
      }
    ]
  },
  {
    id: 'python-programming',
    code: 'SN-104',
    title: 'Python Programming',
    shortTitle: 'Python',
    category: 'Core Languages',
    level: 'Beginner',
    durationWeeks: 12,
    hoursPerWeek: 8,
    format: '100% Online',
    nextCohort: 'Feb 17, 2027',
    imageUrl: '/src/assets/images/catalog_python_flatlay_1798535393204.jpg',
    imageAlt: 'Overhead flat-lay studio photo of an engineering notebook with drawn data charts, matte laptop, pen, and steel ruler',
    summary:
      'Go from clean scripting fundamentals to data analysis, automation pipelines, typed web APIs, and introductory machine learning.',
    overview:
      'Python powers automation, analytics, backend development, and AI engineering. This cohort emphasizes idiomatic code quality, virtual environments, testing, exploratory data analysis, and practical FastAPI services rather than isolated syntax exercises.',
    tools: ['Python 3.12', 'NumPy', 'pandas', 'Matplotlib', 'FastAPI', 'pytest'],
    capstones: [
      'Automated ETL cleaning and reporting pipeline transforming raw CSV/JSON feeds',
      'Interactive analytics notebook uncovering churn and cohort retention drivers',
      'Typed FastAPI backend service backed by automated pytest fixtures'
    ],
    outcomes: [
      'Write clean, typed, well-tested Python modules following PEP 8 conventions',
      'Clean, join, aggregate, and visualize real-world tabular datasets with pandas',
      'Automate recurring engineering tasks and expose scripts as reliable web APIs'
    ],
    instructor: {
      name: 'Jahnavi Alumuri',
      role: 'CTO – SkillNiva',
      background: 'Leading Python Full Stack instruction, automation pipelines, and practical web engineering at SKILLNIVA.'
    },
    modules: [
      {
        weekRange: 'Weeks 1–3',
        title: 'Pythonic Foundations & Clean Structure',
        summary: 'Develop confident fluency with core data structures, functions, and tooling.',
        topics: ['Lists, dicts, sets & comprehensions', 'Modules, venv & type hints', 'File handling & CLI scripting']
      },
      {
        weekRange: 'Weeks 4–6',
        title: 'OOP, Testing & Error Resilience',
        summary: 'Turn quick scripts into maintainable software packages.',
        topics: ['Dataclasses & iterators', 'Structured logging & retries', 'pytest unit & fixture patterns']
      },
      {
        weekRange: 'Weeks 7–9',
        title: 'Data Analysis & Visualization',
        summary: 'Extract reliable decisions from messy operational datasets.',
        topics: ['NumPy vectorized operations', 'pandas merges & time series', 'Clear statistical charting']
      },
      {
        weekRange: 'Weeks 10–12',
        title: 'Web APIs, Automation & Capstone',
        summary: 'Connect your Python pipelines to the web and ship a portfolio project.',
        topics: ['Consuming REST APIs with httpx', 'Building APIs with FastAPI', 'Deployment & code review defense']
      }
    ]
  },
  {
    id: 'sql-database-management',
    code: 'SN-105',
    title: 'SQL & Database Management',
    shortTitle: 'SQL & Databases',
    category: 'Data & Systems',
    level: 'All Levels',
    durationWeeks: 10,
    hoursPerWeek: 8,
    format: '100% Online',
    nextCohort: 'Mar 10, 2027',
    imageUrl: '/src/assets/images/course_sql_database_1798384918355.jpg',
    imageAlt: 'Database engineer inspecting relational schema diagrams in front of a cool cyan-lit enterprise server corridor',
    summary:
      'Design normalized relational schemas, write analytical window queries, tune execution plans, and manage reliable production databases.',
    overview:
      'Every scalable product rests on trustworthy data storage. Through real PostgreSQL datasets, you will master schema normalization, complex joins, indexing strategies, transaction isolation, backups, and practical performance troubleshooting.',
    tools: ['PostgreSQL', 'SQL', 'EXPLAIN ANALYZE', 'Schema Migrations', 'pgAdmin', 'Redis Basics'],
    capstones: [
      'Normalized multi-tenant SaaS database schema with constraints and migration scripts',
      'Executive revenue and cohort retention query library powered by CTEs and window functions',
      'Query-tuning case study reducing slow report latency by more than 80%'
    ],
    outcomes: [
      'Model third-normal-form schemas with appropriate keys, checks, and foreign constraints',
      'Author readable CTEs, aggregations, and rolling window queries for business analytics',
      'Diagnose sequential scans and lock contention using query execution plans'
    ],
    instructor: {
      name: 'K Vasu Deva',
      role: 'Master Trainer – SkillNiva',
      background: 'Leading SQL, relational schema design, and hands-on database management training at SKILLNIVA.'
    },
    modules: [
      {
        weekRange: 'Weeks 1–2',
        title: 'Relational Theory & Schema Design',
        summary: 'Translate real product rules into clean, anomaly-free tables.',
        topics: ['Entity-relationship modeling', 'Normalization (1NF–3NF)', 'Primary, foreign & unique constraints']
      },
      {
        weekRange: 'Weeks 3–5',
        title: 'Analytical SQL & Query Fluency',
        summary: 'Answer complex operational and product questions with clear SQL.',
        topics: ['Multi-table joins & subqueries', 'CTEs & recursive queries', 'Window functions & partitioning']
      },
      {
        weekRange: 'Weeks 6–8',
        title: 'Indexing, Query Plans & Performance',
        summary: 'Understand how PostgreSQL executes your queries under scale.',
        topics: ['B-Tree, GIN & partial indexes', 'Reading EXPLAIN ANALYZE', 'Table partitioning strategies']
      },
      {
        weekRange: 'Weeks 9–10',
        title: 'Transactions, Security & Reliability',
        summary: 'Keep critical production data consistent, backed up, and protected.',
        topics: ['ACID & isolation levels', 'Role-based access & migrations', 'Backups, PITR & capstone audit']
      }
    ]
  },
  {
    id: 'cybersecurity-using-ai',
    code: 'SN-106',
    title: 'Cybersecurity Using AI',
    shortTitle: 'Cybersecurity + AI',
    category: 'AI & Security',
    level: 'Intermediate',
    durationWeeks: 14,
    hoursPerWeek: 10,
    format: '100% Online',
    nextCohort: 'Mar 17, 2027',
    imageUrl: '/src/assets/images/catalog_cyber_fiber_1798535394749.jpg',
    imageAlt: 'Macro photograph of dark anodized hexagonal metallic security mesh interlaced with glowing cyan fiber optic threads',
    summary:
      'Apply machine learning and defensive AI workflows to threat detection, log triage, anomaly hunting, and securing LLM-powered systems.',
    overview:
      'Modern security teams fight automated threats with intelligent defense. Combine core network and application security fundamentals with hands-on AI workflows for phishing triage, SIEM anomaly clustering, and adversarial testing of generative apps.',
    tools: ['Python', 'Wireshark', 'SIEM & Log Analysis', 'Scikit-learn', 'OWASP LLM Top 10', 'Linux'],
    capstones: [
      'AI-assisted SOC log triage pipeline summarizing high-severity alerts with evidence links',
      'Network anomaly detector trained on synthetic flow telemetry with false-positive tuning',
      'Security audit report testing an LLM web application against OWASP prompt and data risks'
    ],
    outcomes: [
      'Map real attack paths across networks, authentication flows, and cloud APIs',
      'Build automated triage scripts that reduce alert fatigue without hiding true positives',
      'Audit generative AI applications for prompt injection, data leakage, and unsafe tool use'
    ],
    instructor: {
      name: 'Ram Mohan Midde',
      role: 'CEO – SkillNiva',
      background: 'Leading Cybersecurity Using AI instruction, threat detection labs, and defensive security workflows at SKILLNIVA.'
    },
    modules: [
      {
        weekRange: 'Weeks 1–3',
        title: 'Security Fundamentals & Threat Modeling',
        summary: 'Establish firm grounding in Linux, networking, IAM, and attacker methodology.',
        topics: ['TCP/IP, TLS & packet inspection', 'OWASP Top 10 web risks', 'STRIDE threat modeling']
      },
      {
        weekRange: 'Weeks 4–7',
        title: 'Anomaly Detection & ML for Defense',
        summary: 'Train practical classifiers and clustering pipelines on security telemetry.',
        topics: ['Log parsing & feature extraction', 'Unsupervised anomaly detection', 'Precision/recall trade-offs in SOCs']
      },
      {
        weekRange: 'Weeks 8–10',
        title: 'AI-Assisted Incident Triage & Automation',
        summary: 'Accelerate phishing analysis, alert enrichment, and containment playbooks.',
        topics: ['Automated IOC extraction', 'LLM-assisted incident summaries', 'Safe human approval workflows']
      },
      {
        weekRange: 'Weeks 11–14',
        title: 'Securing AI Systems & Capstone Defense',
        summary: 'Defend generative applications against adversarial misuse and leakage.',
        topics: ['Prompt injection & jailbreak defense', 'RAG access-control isolation', 'Red-team report & final review']
      }
    ]
  },
  {
    id: 'frontend-web-development',
    code: 'SN-107',
    title: 'Frontend Web Development',
    shortTitle: 'Frontend',
    category: 'Full Stack',
    level: 'Beginner',
    durationWeeks: 10,
    hoursPerWeek: 9,
    format: '100% Online',
    nextCohort: 'Feb 24, 2027',
    imageUrl: '/src/assets/images/catalog_frontend_devices_1798535393642.jpg',
    imageAlt: 'Isometric studio render of matte dark monitor, tablet, and phone displaying responsive cyan-and-white wireframe layouts',
    summary:
      'Build responsive, accessible web interfaces with HTML5, CSS3, modern JavaScript (ES6+), React, and REST API integration for Python backends.',
    overview:
      'Start the frontend pillar of Python Full Stack development with clean semantic markup, modern layout systems, interactive DOM engineering, and component-driven React apps wired smoothly to live backend APIs.',
    tools: ['HTML5 & CSS3', 'Tailwind CSS', 'JavaScript (ES6+)', 'React', 'Fetch / REST APIs', 'Git & Vite'],
    capstones: [
      'Responsive multi-section product website with accessible navigation and forms',
      'Interactive React task and analytics dashboard consuming REST API endpoints',
      'Full client-side storefront with live search, filtering, and local state persistence'
    ],
    outcomes: [
      'Structure clean semantic HTML and responsive CSS Grid / Flexbox layouts for every screen size',
      'Write modern asynchronous JavaScript using promises, async/await, and array transforms',
      'Architect reusable React components with hooks, forms, and live backend API integration'
    ],
    instructor: {
      name: 'Jahnavi Alumuri',
      role: 'CTO – SkillNiva',
      background: 'Leading Frontend, Backend, and Python Full Stack online instruction at SKILLNIVA.'
    },
    modules: [
      {
        weekRange: 'Weeks 1–2',
        title: 'HTML5 Semantics & Modern CSS Layouts',
        summary: 'Craft accessible page structure and responsive visual systems.',
        topics: ['Semantic tags & forms', 'Flexbox & CSS Grid', 'Responsive breakpoints & Tailwind CSS']
      },
      {
        weekRange: 'Weeks 3–5',
        title: 'JavaScript (ES6+) & DOM Interactivity',
        summary: 'Master the core browser language powering dynamic web apps.',
        topics: ['Functions, closures & modules', 'DOM events & validation', 'Async/await & Fetch API']
      },
      {
        weekRange: 'Weeks 6–8',
        title: 'React Component Architecture',
        summary: 'Build fast, maintainable single-page user interfaces.',
        topics: ['Props, state & custom hooks', 'Routing & shared state', 'Forms & loading/error states']
      },
      {
        weekRange: 'Weeks 9–10',
        title: 'API Integration, Accessibility & Deployment',
        summary: 'Connect your UI to Python APIs and ship to production.',
        topics: ['Consuming REST & JSON APIs', 'WCAG accessibility basics', 'Vite build & capstone defense']
      }
    ]
  },
  {
    id: 'python-backend-development',
    code: 'SN-108',
    title: 'Python Backend Development',
    shortTitle: 'Python Backend',
    category: 'Full Stack',
    level: 'Intermediate',
    durationWeeks: 12,
    hoursPerWeek: 10,
    format: '100% Online',
    nextCohort: 'Mar 3, 2027',
    imageUrl: '/src/assets/images/catalog_backend_pipeline_1798535395123.jpg',
    imageAlt: 'Isometric 3D illustration of frosted glass API pipeline modules flowing through cyan tubes into a translucent database vault',
    summary:
      'Engineer scalable server-side applications and REST APIs using Python, Django, Django REST Framework, FastAPI, authentication, and PostgreSQL.',
    overview:
      'Master the backend pillar of Python Full Stack engineering. Design clean database models, implement secure JWT authentication and role-based permissions, write automated API tests, and deploy containerized server applications.',
    tools: ['Python 3.12', 'Django', 'Django REST Framework', 'FastAPI', 'PostgreSQL', 'JWT & Docker'],
    capstones: [
      'Role-based Django REST API with authentication, pagination, and filtering',
      'High-speed FastAPI microservice with Pydantic validation and OpenAPI docs',
      'Containerized backend API deployed with PostgreSQL migrations and automated tests'
    ],
    outcomes: [
      'Model relational data with Django ORM and execute safe schema migrations',
      'Build documented, versioned REST APIs with proper validation, errors, and JWT security',
      'Write automated endpoint test suites and package services cleanly using Docker'
    ],
    instructor: {
      name: 'Jahnavi Alumuri',
      role: 'CTO – SkillNiva',
      background: 'Leading Frontend, Backend, and Python Full Stack online instruction at SKILLNIVA.'
    },
    modules: [
      {
        weekRange: 'Weeks 1–3',
        title: 'Web Protocols & Django Fundamentals',
        summary: 'Understand HTTP, routing, MVC/MVT patterns, and server architecture.',
        topics: ['HTTP lifecycle & status codes', 'Django project structure & views', 'Admin panel & templates']
      },
      {
        weekRange: 'Weeks 4–6',
        title: 'ORM Modeling & Database Integration',
        summary: 'Connect backend logic cleanly to relational PostgreSQL databases.',
        topics: ['Models, relations & migrations', 'Query optimization basics', 'Seeding & transaction safety']
      },
      {
        weekRange: 'Weeks 7–9',
        title: 'REST APIs with DRF & FastAPI',
        summary: 'Build reliable JSON APIs ready for React and mobile clients.',
        topics: ['Serializers & Pydantic schemas', 'JWT auth & role permissions', 'CORS, rate limits & validation']
      },
      {
        weekRange: 'Weeks 10–12',
        title: 'Testing, Docker & Cloud Deployment',
        summary: 'Ship production-grade backend systems with confidence.',
        topics: ['pytest & API integration tests', 'Environment config & Docker', 'Deployment & capstone review']
      }
    ]
  },
  {
    id: 'python-full-stack-development',
    code: 'SN-109',
    title: 'Python Full Stack Development',
    shortTitle: 'Python Full Stack',
    category: 'Full Stack',
    level: 'All Levels',
    durationWeeks: 16,
    hoursPerWeek: 10,
    format: '100% Online',
    nextCohort: 'Feb 17, 2027',
    imageUrl: '/src/assets/images/course_python_fullstack_1798535043024.jpg',
    imageAlt: 'Full stack developer building a web interface alongside Python backend code and database schemas at dusk',
    summary:
      'Complete end-to-end web engineering combining Frontend (HTML, CSS, JavaScript, React), Backend (Python, Django, FastAPI), SQL databases, and deployment.',
    overview:
      'Our comprehensive Python Full Stack track bridges every layer of modern web software—from responsive React interfaces to secure Django/FastAPI APIs, relational PostgreSQL storage, Git team workflows, and cloud hosting.',
    tools: ['HTML / CSS / JS', 'React', 'Python & Django', 'FastAPI', 'PostgreSQL & SQL', 'Git & Docker'],
    capstones: [
      'Complete e-commerce or booking platform with React frontend, Django API, and PostgreSQL',
      'Authenticated multi-user SaaS workspace with role dashboards and live REST integration',
      'Production-deployed full stack portfolio application with CI checks and documentation'
    ],
    outcomes: [
      'Build complete web products spanning responsive UI, REST API backend, and relational database',
      'Implement secure user registration, login, JWT sessions, and protected routes end to end',
      'Version, test, containerize, and deploy full stack Python web applications to the cloud'
    ],
    instructor: {
      name: 'Jahnavi Alumuri',
      role: 'CTO – SkillNiva',
      background: 'Leading Frontend, Backend, and Python Full Stack online instruction at SKILLNIVA.'
    },
    modules: [
      {
        weekRange: 'Weeks 1–4',
        title: 'Frontend Foundations: HTML, CSS & JavaScript',
        summary: 'Design responsive, interactive web layouts from scratch.',
        topics: ['Semantic HTML5 & Tailwind CSS', 'ES6+ JavaScript & async Fetch', 'Accessible forms & UX patterns']
      },
      {
        weekRange: 'Weeks 5–8',
        title: 'Modern UI Engineering with React',
        summary: 'Turn static designs into modular, state-driven client applications.',
        topics: ['Components, hooks & routing', 'Client state & API caching', 'Form validation & responsive tables']
      },
      {
        weekRange: 'Weeks 9–12',
        title: 'Python Backend & SQL Database Layer',
        summary: 'Power your frontend with secure Django/FastAPI services and PostgreSQL.',
        topics: ['Django ORM & REST APIs', 'FastAPI async endpoints', 'Auth, JWT & SQL relationships']
      },
      {
        weekRange: 'Weeks 13–16',
        title: 'Integration, Deployment & Full Stack Capstone',
        summary: 'Connect every layer, test thoroughly, and launch live online.',
        topics: ['Full stack auth & CORS wiring', 'Git workflows & Docker setup', 'Cloud deployment & demo defense']
      }
    ]
  },
  {
    id: 'interview-coach',
    code: 'SN-110',
    title: 'Interview Coach',
    shortTitle: 'Interview Coach',
    category: 'Career Readiness',
    level: 'All Levels',
    durationWeeks: 6,
    hoursPerWeek: 6,
    format: '100% Online',
    nextCohort: 'Feb 24, 2027',
    imageUrl: '/src/assets/images/catalog_interview_coach_1798558286454.jpg',
    imageAlt: 'Minimalist online interview coaching workstation with studio microphone, video call laptop, and STAR method notebook',
    summary:
      'Prepare confidently for technical, behavioral, and HR interviews through live mock rounds, STAR storytelling, resume walkthroughs, and structured feedback.',
    overview:
      'Stop leaving interviews to guesswork. Practice realistic online screening, project deep-dive, and HR rounds with personalized feedback on structure, technical clarity, body language, and answering challenging questions with composure.',
    tools: ['Mock Interviews', 'STAR Framework', 'Resume Walkthrough', 'System & Project Pitch', 'Video Review'],
    capstones: [
      'Two recorded end-to-end mock interviews (Technical + HR) with annotated scorecards',
      'Polished 90-second self-introduction and project walkthrough script',
      'Curated bank of 25 personalized behavioral and situational answers'
    ],
    outcomes: [
      'Structure concise, high-impact responses using the STAR storytelling framework',
      'Explain your technical projects, challenges, and trade-offs clearly to interviewers',
      'Handle virtual camera presence, salary conversations, and tough follow-up questions calmly'
    ],
    instructor: {
      name: 'Jahnavi Sankirtana',
      role: 'Founder & CSO – SkillNiva',
      background: 'Coaching learners in interview preparation, professional communication, and placement readiness at SKILLNIVA.'
    },
    modules: [
      {
        weekRange: 'Weeks 1–2',
        title: 'Interview Foundations & Personal Narrative',
        summary: 'Craft a compelling introduction and align your story with target roles.',
        topics: ['Tell me about yourself mastery', 'Decoding job descriptions', 'Resume-to-story alignment']
      },
      {
        weekRange: 'Weeks 3–4',
        title: 'Behavioral, Technical & Project Rounds',
        summary: 'Practice answering problem-solving, teamwork, and project deep-dive prompts.',
        topics: ['STAR behavioral answers', 'Presenting capstone projects clearly', 'Thinking aloud under pressure']
      },
      {
        weekRange: 'Weeks 5–6',
        title: 'Live Mock Interviews & HR Readiness',
        summary: 'Run full simulated online interviews with actionable line-by-line review.',
        topics: ['Virtual camera & voice presence', 'Mock HR & culture-fit panel', 'Post-interview follow-up etiquette']
      }
    ]
  },
  {
    id: 'communication-skills-trainer',
    code: 'SN-111',
    title: 'Communication Skills Trainer',
    shortTitle: 'Communication Skills',
    category: 'Career Readiness',
    level: 'All Levels',
    durationWeeks: 6,
    hoursPerWeek: 5,
    format: '100% Online',
    nextCohort: 'Mar 3, 2027',
    imageUrl: '/src/assets/images/catalog_communication_skills_1798558286552.jpg',
    imageAlt: 'Studio condenser microphone against dark acoustic panels illuminated by sculptural cyan sound wave light ribbons',
    summary:
      'Build clear spoken English fluency, confident presentation skills, active listening, professional email writing, and effective workplace communication.',
    overview:
      'Strong technical skills shine brightest when communicated clearly. Through interactive online speaking drills, group discussions, and real workplace writing exercises, you will develop crisp articulation, vocabulary, and executive presence.',
    tools: ['Spoken Fluency', 'Business Writing', 'Presentations', 'Group Discussions', 'Active Listening'],
    capstones: [
      'Five-minute recorded technical or career presentation with delivery feedback',
      'Professional workplace writing kit (cold outreach, status update, and follow-up emails)',
      'Moderated online group discussion evaluation highlighting clarity and listening skills'
    ],
    outcomes: [
      'Speak clearly with improved pacing, pronunciation, and structured thought delivery',
      'Write concise, professional emails, reports, and project summaries without clutter',
      'Contribute constructively in meetings, client calls, and campus group discussions'
    ],
    instructor: {
      name: 'Jahnavi Sankirtana',
      role: 'Founder & CSO – SkillNiva',
      background: 'Coaching learners in interview preparation, professional communication, and placement readiness at SKILLNIVA.'
    },
    modules: [
      {
        weekRange: 'Weeks 1–2',
        title: 'Fluency, Clarity & Active Listening',
        summary: 'Eliminate filler habits and organize spoken ideas effortlessly.',
        topics: ['Voice modulation & pacing', 'Reducing hesitation & filler words', 'Structured active listening']
      },
      {
        weekRange: 'Weeks 3–4',
        title: 'Professional Writing & Email Etiquette',
        summary: 'Write clear, respectful, action-oriented messages for modern teams.',
        topics: ['Business email structure', 'Concise chat & standup updates', 'LinkedIn & outreach messaging']
      },
      {
        weekRange: 'Weeks 5–6',
        title: 'Presentations & Group Discussions',
        summary: 'Command attention in online meetings, demos, and discussion panels.',
        topics: ['Slide storytelling fundamentals', 'Handling Q&A gracefully', 'Live group discussion simulations']
      }
    ]
  },
  {
    id: 'placement-trainer',
    code: 'SN-112',
    title: 'Placement Trainer',
    shortTitle: 'Placement Trainer',
    category: 'Career Readiness',
    level: 'All Levels',
    durationWeeks: 8,
    hoursPerWeek: 8,
    format: '100% Online',
    nextCohort: 'Feb 17, 2027',
    imageUrl: '/src/assets/images/catalog_placement_trainer_1798558286950.jpg',
    imageAlt: 'Isometric 3D ascending slate and frosted glass stepping stones leading toward a glowing cyan beacon',
    summary:
      'Complete end-to-end campus and off-campus placement readiness covering aptitude, ATS resumes, LinkedIn optimization, group discussions, and mock drives.',
    overview:
      'Designed to take students and job seekers smoothly from preparation to offer readiness. Combine quantitative aptitude practice, ATS-friendly resume engineering, outreach strategy, and full simulated placement drives in one structured online program.',
    tools: ['Aptitude & Reasoning', 'ATS Resume Design', 'LinkedIn Strategy', 'Group Discussions', 'Mock Drives'],
    capstones: [
      'Recruiter-ready ATS resume and optimized LinkedIn profile tailored to your target role',
      'Timed aptitude and logical reasoning benchmark portfolio with accuracy tracking',
      'Complete end-to-end mock placement drive spanning test, GD, and final HR interview'
    ],
    outcomes: [
      'Solve quantitative, logical, and verbal aptitude assessments accurately under time limits',
      'Build an ATS-compliant resume and compelling online profile that attracts recruiters',
      'Execute a disciplined campus and off-campus application and networking plan'
    ],
    instructor: {
      name: 'Jahnavi Sankirtana',
      role: 'Founder & CSO – SkillNiva',
      background: 'Coaching learners in interview preparation, professional communication, and placement readiness at SKILLNIVA.'
    },
    modules: [
      {
        weekRange: 'Weeks 1–2',
        title: 'ATS Resume, Portfolio & LinkedIn Setup',
        summary: 'Position your academic and project experience for recruiter visibility.',
        topics: ['ATS keyword formatting', 'Quantifying project impact', 'LinkedIn headline & networking']
      },
      {
        weekRange: 'Weeks 3–4',
        title: 'Quantitative, Logical & Verbal Aptitude',
        summary: 'Build speed and accuracy for online screening assessments.',
        topics: ['Percentages, ratios & probability', 'Puzzles & seating arrangements', 'Reading comprehension & grammar']
      },
      {
        weekRange: 'Weeks 5–6',
        title: 'Group Discussions & Job Search Strategy',
        summary: 'Stand out in collaborative rounds and off-campus outreach.',
        topics: ['Opening, structuring & closing GDs', 'Tracking applications effectively', 'Referral & recruiter outreach']
      },
      {
        weekRange: 'Weeks 7–8',
        title: 'Full Simulated Placement Drive',
        summary: 'Test readiness across every stage with personalized improvement plans.',
        topics: ['Timed online assessment round', 'Simulated GD & technical screen', 'Final HR panel & action roadmap']
      }
    ]
  }
];

export const METHODOLOGY_STAGES: MethodologyStage[] = [
  {
    index: '01',
    title: 'Core Foundations',
    subtitle: 'Conceptual clarity before abstraction',
    description:
      'Every cohort starts with small live workshops focused on first principles—how memory behaves, how attention weights route context, or how relational planners choose an index. No blind copy-pasting from tutorials.',
    weeklyRhythm: '2 live concept sessions · 1 guided lab walkthrough · 1 Q&A clinic',
    deliverable: 'Annotated problem sets reviewed by practicing engineers',
    sampleLabel: 'Example · C++20 ownership check',
    sampleCode: `std::unique_ptr<Packet> parse_frame(std::span<const std::byte> raw) {
  if (raw.size() < kHeaderBytes) return nullptr;
  auto pkt = std::make_unique<Packet>();
  pkt->checksum = crc32(raw.subspan(0, raw.size() - 4));
  return pkt; // deterministic cleanup via RAII
}`,
    linkedCourseId: 'c-cpp-programming'
  },
  {
    index: '02',
    title: 'Guided Architecture Labs',
    subtitle: 'Build real modules every single week',
    description:
      'Mid-week labs mirror actual engineering tickets. You design schemas, test edge cases, benchmark queries, and commit clean pull requests that follow production repository conventions.',
    weeklyRhythm: 'Weekly repo assignment · Automated test checks · Peer review',
    deliverable: 'Tested feature branch matching specification benchmarks',
    sampleLabel: 'Example · PostgreSQL retention window query',
    sampleCode: `WITH cohort_activity AS (
  SELECT user_id,
         date_trunc('month', event_at) AS active_month,
         MIN(date_trunc('month', event_at))
           OVER (PARTITION BY user_id) AS signup_month
  FROM learning_events
)
SELECT signup_month, active_month, COUNT(DISTINCT user_id) AS learners
FROM cohort_activity
GROUP BY 1, 2
ORDER BY 1, 2;`,
    linkedCourseId: 'sql-database-management'
  },
  {
    index: '03',
    title: 'Applied Capstone Builds',
    subtitle: 'Deployed projects with measurable outcomes',
    description:
      'In the final weeks, learners integrate course tools into an original capstone application with documentation, reproducible tests, security checks, and performance measurements.',
    weeklyRhythm: 'Architecture spec sign-off · 2 build sprints · Live demo day',
    deliverable: 'Public portfolio repository + recorded engineering walkthrough',
    sampleLabel: 'Example · Grounded RAG response contract',
    sampleCode: `export interface GroundedAnswer {
  answer: string;
  citations: Array<{ sourceId: string; quote: string }>;
  latencyMs: number;
  confidence: 'high' | 'medium' | 'insufficient_context';
}`,
    linkedCourseId: 'generative-ai'
  },
  {
    index: '04',
    title: 'Code Review & Placement',
    subtitle: 'Senior feedback built for interviews',
    description:
      'Instructors run realistic technical defenses, mock system-design interviews, and portfolio reviews so you can articulate trade-offs clearly to hiring managers and engineering teams.',
    weeklyRhythm: '1-on-1 code audit · Mock technical screen · Resume clinic',
    deliverable: 'Interview-ready technical portfolio & verified completion dossier',
    sampleLabel: 'Example · Alert triage scoring gate',
    sampleCode: `def escalate_alert(score: float, asset_tier: str) -> str:
    if asset_tier == "critical" and score >= 0.72:
        return "page_oncall"
    if score >= 0.58:
        return "analyst_queue"
    return "archive_with_audit_log"`,
    linkedCourseId: 'cybersecurity-using-ai'
  }
];

export const FAQS: FaqItem[] = [
  {
    question: 'Do I need prior coding experience to join?',
    answer:
      'Java Programming, Python Programming, Frontend Web Development, Python Full Stack Development, and all Career Readiness tracks (Interview Coach, Communication Skills Trainer, and Placement Trainer) welcome beginners. C & C++ and SQL & Databases suit motivated beginners and working developers alike. Python Backend, Generative AI, and Cybersecurity Using AI assume basic comfort reading Python scripts.'
  },
  {
    question: 'Are all courses conducted completely online?',
    answer:
      'Yes. Every SKILLNIVA course is delivered 100% online with zero campus attendance required. You can join live online workshops, ask questions in real time, and submit projects directly from anywhere.'
  },
  {
    question: 'How are online classes and lab reviews scheduled?',
    answer:
      'Each track runs two live online 90-minute evening workshops per week (plus optional weekend office hours). Every session is recorded in high resolution within two hours, so learners across time zones or full-time jobs never fall behind.'
  },
  {
    question: 'What kind of certificate do graduates receive?',
    answer:
      'Graduates who pass their capstone defense receive a verified SKILLNIVA Engineering Certificate linked directly to their reviewed capstone repositories, architecture notes, and instructor evaluation summary.'
  },
  {
    question: 'What equipment or software do I need to participate?',
    answer:
      'A standard laptop or desktop with a modern web browser and stable internet connection is enough to get started. Step-by-step setup guides are provided for every language, database, and lab environment before week one.'
  },
  {
    question: 'How large is each online batch?',
    answer:
      'Online batches are capped at 28 learners per track so every pull request, database schema, and capstone design receives direct written feedback from your lead instructor and mentors.'
  }
];

export const LOGO_ASSET_PATH = '/assets/aistudio/skillniva_c949a471.jpeg';
