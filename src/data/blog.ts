export interface CaseStudy {
  id: string;
  title: string;
  problemStatement: string;
  technicalArchitecture: string;
  keyEngineeringDecisions: string;
  outcomes: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'sentinel',
    title: 'Sentinel',
    problemStatement: 'The client needed a robust security monitoring system capable of processing high-volume event logs in real-time to detect anomalous behavior and potential intrusions across distributed microservices.',
    technicalArchitecture: 'Built on a scalable event-driven architecture using Apache Kafka for log ingestion, Spring Boot for the core processing engine, and React for the real-time security dashboard. Data is persisted in Elasticsearch for fast querying.',
    keyEngineeringDecisions: 'Chose Kafka over traditional message queues to handle sudden spikes in log volume without backpressure. Implemented a custom rules engine in Java to allow security analysts to define detection parameters dynamically.',
    outcomes: 'Reduced median threat detection time from 45 minutes to under 2 seconds. Successfully processes over 10,000 events per second with 99.99% uptime.'
  },
  {
    id: 'afyanest',
    title: 'AfyaNest',
    problemStatement: 'Healthcare providers lacked a unified platform to manage patient records, appointments, and telemedicine sessions, leading to fragmented patient care and administrative inefficiencies.',
    technicalArchitecture: 'A HIPAA-compliant monolithic architecture transitioning to microservices. The backend is powered by Spring Boot and PostgreSQL, with a React frontend utilizing WebRTC for secure video consultations.',
    keyEngineeringDecisions: 'Prioritized strict data isolation and encryption at rest/transit over initial development speed to meet healthcare compliance standards. Opted for PostgreSQL for strong ACID compliance regarding medical records.',
    outcomes: 'Onboarded 50+ clinics within the first six months. Improved patient no-show rates by 30% through automated SMS reminders and integrated telemedicine options.'
  },
  {
    id: 'trustindex',
    title: 'TrustIndex',
    problemStatement: 'E-commerce platforms struggled with fraudulent reviews. The goal was to build a decentralized verification system that ensures product reviews are tied to verified purchases.',
    technicalArchitecture: 'Utilizes a lightweight Node.js/Express API gateway aggregating data from a Python-based NLP sentiment analysis service. The frontend is built with React and Tailwind CSS for seamless integration into existing merchant sites.',
    keyEngineeringDecisions: 'Implemented a sophisticated caching layer using Redis to serve verification badges instantly without hitting the primary database. Used machine learning models to identify patterns indicative of bot-generated reviews.',
    outcomes: 'Identified and filtered out over 200,000 fraudulent reviews across partner networks. Increased user trust metrics by 45% for participating merchants.'
  },
  {
    id: 'gofoods',
    title: 'GoFoods',
    problemStatement: 'A growing food delivery startup required a performant, scalable logistics platform to match orders with drivers optimally while providing real-time tracking to customers.',
    technicalArchitecture: 'A distributed system utilizing WebSockets for real-time location tracking. The matching engine is written in Go for raw performance, while the customer and restaurant portals use React and TypeScript.',
    keyEngineeringDecisions: 'Adopted a geospatial indexing system (PostGIS) to quickly calculate driver proximity and optimize routing. Moved away from polling to WebSocket connections to significantly reduce server load and improve battery life on the driver app.',
    outcomes: 'Decreased average delivery times by 12%. Scaled gracefully to handle 5,000+ concurrent active orders during peak meal hours without degradation in tracking accuracy.'
  }
];
