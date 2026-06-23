// Service-specific FAQ data for rich results and lead conversion
export const SERVICE_FAQS = {
  "digital-transformation": {
    service: "Digital Transformation",
    faqs: [
      {
        q: "What is digital transformation and why does my business need it?",
        a: "Digital transformation is the process of integrating digital technology into all areas of your business operations. It's essential because it improves efficiency, reduces manual work, enhances customer experience, and enables data-driven decision-making.",
      },
      {
        q: "How long does a digital transformation project typically take?",
        a: "Most digital transformation projects take 6-12 months depending on complexity. We provide a detailed timeline during the discovery phase based on your specific business needs and scope.",
      },
      {
        q: "What are the main challenges in digital transformation?",
        a: "Common challenges include change management, legacy system integration, staff training, data migration, and ROI measurement. We address these through strategic planning, phased implementation, and continuous support.",
      },
      {
        q: "How do you ensure digital transformation delivers ROI?",
        a: "We focus on measurable outcomes: time saved, cost reduction, revenue growth, and improved customer satisfaction. We establish KPIs upfront and track them throughout implementation.",
      },
      {
        q: "Can you integrate new systems with our existing legacy software?",
        a: "Yes. We use API-first architecture and middleware solutions to seamlessly connect new digital systems with legacy software, ensuring data consistency and minimal disruption.",
      },
    ],
  },
  "ai-automation": {
    service: "AI Automation",
    faqs: [
      {
        q: "What types of business processes can AI automation handle?",
        a: "AI automation can handle document processing, customer service, data entry, workflow routing, predictive analytics, fraud detection, inventory management, and much more.",
      },
      {
        q: "How is AI different from traditional automation?",
        a: "Traditional automation follows predefined rules. AI automation learns from patterns, adapts to variations, handles exceptions intelligently, and improves over time through machine learning.",
      },
      {
        q: "What is the cost of implementing AI automation solutions?",
        a: "Cost varies based on complexity and scope. We provide transparent pricing after assessing your specific needs. Most clients see ROI within 6-12 months through efficiency gains.",
      },
      {
        q: "Do you provide AI automation for government organizations?",
        a: "Yes. We specialize in government-compliant AI automation solutions that meet security, audit, and compliance requirements.",
      },
      {
        q: "How accurate is AI automation and what if it makes mistakes?",
        a: "Modern AI solutions achieve 95%+ accuracy. We implement human-in-the-loop workflows where critical decisions are reviewed by staff, ensuring accountability and continuous improvement.",
      },
    ],
  },
  "crm-development": {
    service: "CRM Development",
    faqs: [
      {
        q: "What is a CRM system and why does my business need one?",
        a: "A CRM (Customer Relationship Management) system helps manage customer interactions, sales pipelines, and lead tracking. It improves sales efficiency, customer retention, and revenue growth.",
      },
      {
        q: "What features should a custom CRM include?",
        a: "Essential features: contact management, sales pipeline tracking, activity logging, email integration, reporting dashboards, mobile access, and third-party integrations. We customize based on your specific business processes.",
      },
      {
        q: "Can you integrate CRM with our existing accounting or ERP software?",
        a: "Absolutely. We design CRM systems with API-first architecture that integrates seamlessly with your accounting software, email, communication tools, and enterprise systems.",
      },
      {
        q: "How quickly can you implement a CRM solution?",
        a: "A custom CRM typically takes 8-12 weeks from requirements to go-live. We provide phased implementations to minimize disruption to your operations.",
      },
      {
        q: "What kind of training and support do you provide post-launch?",
        a: "We provide comprehensive user training, go-live support, and ongoing maintenance plans including bug fixes, feature updates, and technical assistance.",
      },
    ],
  },
  "erp-development": {
    service: "ERP Development",
    faqs: [
      {
        q: "What is an ERP system and how does it benefit enterprises?",
        a: "An ERP (Enterprise Resource Planning) system integrates all business functions—finance, HR, inventory, operations, procurement—into one unified platform. It improves visibility, reduces redundancy, and enables data-driven decisions.",
      },
      {
        q: "How is custom ERP different from off-the-shelf solutions?",
        a: "Custom ERP is tailored to your specific business processes, workflows, and industry requirements. Off-the-shelf solutions require you to change your processes to fit the software.",
      },
      {
        q: "How long does it take to implement an ERP system?",
        a: "Custom ERP implementation typically takes 4-6 months for mid-sized businesses. We use agile methodology with phased rollouts to reduce risk and ensure continuous value delivery.",
      },
      {
        q: "What about data migration and security during ERP implementation?",
        a: "We handle secure data migration with validation checks, backup protocols, and rollback plans. All data is encrypted and compliant with industry standards (ISO, GDPR, etc.).",
      },
      {
        q: "Can an ERP system scale as our business grows?",
        a: "Yes. Our ERP systems are built on cloud-native, microservices architecture designed to scale with your business without performance degradation or major overhauls.",
      },
    ],
  },
  "custom-software": {
    service: "Custom Software Development",
    faqs: [
      {
        q: "Why should I invest in custom software instead of using off-the-shelf solutions?",
        a: "Custom software aligns perfectly with your business processes, avoids unnecessary features, provides competitive advantage, and often has lower total cost of ownership than multiple off-the-shelf tools.",
      },
      {
        q: "What is your software development process?",
        a: "We follow agile methodology: discovery → design → development → testing → deployment → support. Regular sprints and demos ensure transparency and feedback integration.",
      },
      {
        q: "How do you ensure software quality and performance?",
        a: "We use automated testing, code reviews, performance monitoring, and security audits. We also provide post-launch support and continuous optimization.",
      },
      {
        q: "Can you add new features to custom software after launch?",
        a: "Yes. Our software is built with scalable architecture. You can add features, integrations, and capabilities anytime through maintenance plans or new development phases.",
      },
      {
        q: "What happens if I want to move my software to the cloud later?",
        a: "Our custom solutions are cloud-ready or cloud-native. We design with cloud migration in mind, so transitioning is seamless.",
      },
    ],
  },
};

export type ServiceFAQKey = keyof typeof SERVICE_FAQS;
