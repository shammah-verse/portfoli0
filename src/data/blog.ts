export interface CaseStudyStep {
  title: string;
  description: string;
  image?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  hook: string;
  heroImage: string;
  dates: string;
  techStack: string[];
  problemStatement: string;
  technicalArchitecture: string;
  steps: CaseStudyStep[];
  keyEngineeringDecisions: string;
  outcomes: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'sentinel',
    title: 'Sentinel',
    hook: 'A high-performance security monitoring system processing 10k+ events/sec.',
    heroImage: '/assets/sentinel.png',
    dates: 'Jan 2024 - Mar 2024',
    techStack: ['React', 'Spring Boot', 'Apache Kafka', 'Elasticsearch'],
    problemStatement: 'The client needed a robust security monitoring system capable of processing high-volume event logs in real-time to detect anomalous behavior and potential intrusions across distributed microservices.',
    technicalArchitecture: 'Built on a scalable event-driven architecture using Apache Kafka for log ingestion, Spring Boot for the core processing engine, and React for the real-time security dashboard. Data is persisted in Elasticsearch for fast querying.',
    steps: [
      {
        title: 'Phase 1: Kafka Log Ingestion Pipeline',
        description: 'We started by establishing a distributed Kafka cluster to handle the massive influx of event logs from over 50 microservices. This decoupled the ingestion from the processing layer.'
      },
      {
        title: 'Phase 2: Real-time Rule Engine',
        description: 'Implemented a custom Spring Boot rules engine that consumes Kafka streams and applies security analyst-defined detection parameters dynamically.'
      },
      {
        title: 'Phase 3: React Dashboard & Visualization',
        description: 'Built a dark-themed, high-performance React dashboard utilizing WebSocket connections for live threat visualization and charting without browser lag.'
      }
    ],
    keyEngineeringDecisions: 'Chose Kafka over traditional message queues to handle sudden spikes in log volume without backpressure. Implemented a custom rules engine in Java to allow security analysts to define detection parameters dynamically.',
    outcomes: 'Reduced median threat detection time from 45 minutes to under 2 seconds. Successfully processes over 10,000 events per second with 99.99% uptime.'
  },
  {
    id: 'afyanest',
    title: 'AfyaNest',
    hook: 'Unifying patient care through a HIPAA-compliant telemedicine platform.',
    heroImage: '/assets/afyanest.png',
    dates: 'Aug 2023 - Dec 2023',
    techStack: ['React', 'WebRTC', 'Spring Boot', 'PostgreSQL'],
    problemStatement: 'Healthcare providers lacked a unified platform to manage patient records, appointments, and telemedicine sessions, leading to fragmented patient care and administrative inefficiencies.',
    technicalArchitecture: 'A HIPAA-compliant monolithic architecture transitioning to microservices. The backend is powered by Spring Boot and PostgreSQL, with a React frontend utilizing WebRTC for secure video consultations.',
    steps: [
      {
        title: 'Phase 1: Secure Data Layer',
        description: 'Configured a PostgreSQL database with strict encryption at rest and role-based access control (RBAC) to ensure absolute HIPAA compliance.'
      },
      {
        title: 'Phase 2: Appointment & Record Management',
        description: 'Developed the core CRM features allowing doctors to seamlessly manage patient history, prescriptions, and scheduling.'
      },
      {
        title: 'Phase 3: WebRTC Telemedicine Integration',
        description: 'Integrated WebRTC to facilitate secure, peer-to-peer video consultations directly within the browser, avoiding third-party application dependencies.'
      }
    ],
    keyEngineeringDecisions: 'Prioritized strict data isolation and encryption at rest/transit over initial development speed to meet healthcare compliance standards. Opted for PostgreSQL for strong ACID compliance regarding medical records.',
    outcomes: 'Onboarded 50+ clinics within the first six months. Improved patient no-show rates by 30% through automated SMS reminders and integrated telemedicine options.'
  },
  {
    id: 'trustindex',
    title: 'TrustIndex',
    hook: 'Decentralized verification engine fighting e-commerce review fraud.',
    heroImage: '/assets/trustindex.png',
    dates: 'Apr 2023 - Jul 2023',
    techStack: ['React', 'Node.js', 'Python', 'Redis'],
    problemStatement: 'E-commerce platforms struggled with fraudulent reviews. The goal was to build a decentralized verification system that ensures product reviews are tied to verified purchases.',
    technicalArchitecture: 'Utilizes a lightweight Node.js/Express API gateway aggregating data from a Python-based NLP sentiment analysis service. The frontend is built with React and Tailwind CSS for seamless integration into existing merchant sites.',
    steps: [
      {
        title: 'Phase 1: NLP Bot Detection',
        description: 'Trained a Python machine learning model using vast datasets of known bot reviews to identify fraudulent patterns and sentiment anomalies.'
      },
      {
        title: 'Phase 2: High-Speed Caching',
        description: 'Implemented a Redis caching layer at the Node.js API gateway to serve verification badges instantly across thousands of merchant product pages.'
      },
      {
        title: 'Phase 3: Merchant Dashboard',
        description: 'Built a sleek React dashboard for merchants to review flagged content, adjust trust thresholds, and view verification analytics.'
      }
    ],
    keyEngineeringDecisions: 'Implemented a sophisticated caching layer using Redis to serve verification badges instantly without hitting the primary database. Used machine learning models to identify patterns indicative of bot-generated reviews.',
    outcomes: 'Identified and filtered out over 200,000 fraudulent reviews across partner networks. Increased user trust metrics by 45% for participating merchants.'
  },
  {
    id: 'gofoods',
    title: 'GoFoods',
    hook: 'High-performance logistics platform for real-time food delivery tracking.',
    heroImage: '/assets/gofoods.png',
    dates: 'Nov 2022 - Mar 2023',
    techStack: ['React', 'TypeScript', 'Go', 'PostGIS'],
    problemStatement: 'A growing food delivery startup required a performant, scalable logistics platform to match orders with drivers optimally while providing real-time tracking to customers.',
    technicalArchitecture: 'A distributed system utilizing WebSockets for real-time location tracking. The matching engine is written in Go for raw performance, while the customer and restaurant portals use React and TypeScript.',
    steps: [
      {
        title: 'Phase 1: Geospatial Routing Engine',
        description: 'Leveraged PostGIS to quickly calculate proximity vectors and optimize driver routes based on live traffic heuristics.'
      },
      {
        title: 'Phase 2: Go Matching Algorithm',
        description: 'Wrote a high-concurrency matching algorithm in Go to pair available drivers with incoming restaurant orders in milliseconds.'
      },
      {
        title: 'Phase 3: WebSocket Tracking',
        description: 'Replaced traditional HTTP polling with persistent WebSocket connections, ensuring smooth map animations and real-time updates for customers.'
      }
    ],
    keyEngineeringDecisions: 'Adopted a geospatial indexing system (PostGIS) to quickly calculate driver proximity and optimize routing. Moved away from polling to WebSocket connections to significantly reduce server load and improve battery life on the driver app.',
    outcomes: 'Decreased average delivery times by 12%. Scaled gracefully to handle 5,000+ concurrent active orders during peak meal hours without degradation in tracking accuracy.'
  }
];
