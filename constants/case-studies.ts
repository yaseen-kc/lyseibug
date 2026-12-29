export interface CaseStudyModule {
  title: string;
  desc: string;
  items: string[];
}

export interface CaseStudyStat {
  value: string;
  label: string;
}

export interface CaseStudySection {
  title: string;
  paragraphs: string[];
}

export interface CaseStudyLifecycle {
  title: string;
  intro: string;
  steps: string[];
}

export interface CaseStudyData {
  /** Matches the `id` of the entry in CLIENTS_DATA (constants/clients.ts). */
  clientId: string;
  /** Used in the "Case Studies | name" label. */
  name: string;
  /** Category pill shown in the hero. */
  sector: string;
  /** One-sentence summary, shown as the page H1. */
  headline: string;
  metadata: {
    website?: string;
    websiteLabel?: string;
    geography: string;
    industry: string;
    platform: string;
  };
  challenge: CaseStudySection;
  solution: CaseStudySection;
  modulesTitle: string;
  modules: CaseStudyModule[];
  lifecycle?: CaseStudyLifecycle;
  outcomes: CaseStudySection;
  stats: CaseStudyStat[];
  deliveredTitle: string;
  delivered: string[];
  /** Optional "key features / what we implemented" list. */
  implementedTitle?: string;
  implemented?: string[];
  techStack: string[];
}

export const CASE_STUDIES: Record<string, CaseStudyData> = {
  adorables: {
    clientId: "adorables",
    name: "Adorables",
    sector: "Baby Products Manufacturing & Retail",
    headline:
      "Digitizing manufacturing, finance, procurement, workforce, and retail operations into one connected system, built to support a fast-growing baby products brand.",
    metadata: {
      website: "https://adorables.online/",
      websiteLabel: "adorables.online",
      geography: "Kerala, India",
      industry: "Baby Products Manufacturing & Retail",
      platform: "ERPNext / Frappe",
    },
    challenge: {
      title: "Managing growth without operational disconnect",
      paragraphs: [
        "Adorables evolved from a homegrown motherhood brand into a growing baby products business with in-house manufacturing, retail operations, procurement workflows, workforce coordination, and expanding financial operations. As the business scaled, managing production planning, inventory movement, procurement, employee operations, and accounting through disconnected systems created operational friction. Adorables manufactures and sells a wide range of maternity and baby essentials, including bedding, baby nests, cradles, feeding products, and newborn accessories.",
        "Production workflows required stronger visibility between raw materials, purchasing, and finished product demand. Financial reporting needed centralized control, while workforce operations required a structured HR system to support a growing team and day-to-day operational management. Adorables operates its own manufacturing unit and retail presence while serving customers across India.",
        "The business required more than software deployment. It needed a unified operational ecosystem capable of connecting manufacturing, procurement, finance, HR, and sales operations into one scalable platform.",
      ],
    },
    solution: {
      title: "A connected ERP foundation for manufacturing and retail operations",
      paragraphs: [
        "A customized ERPNext implementation was deployed to centralize Adorables' operational workflows, connecting HRMS, production planning, procurement, accounting, inventory, and sales into one integrated system.",
        "Production planning workflows were structured to provide better visibility into material requirements, manufacturing schedules, and product demand forecasting. Procurement and purchase operations were aligned directly with stock and production requirements, reducing operational inefficiencies.",
        "Selling operations were digitized to improve transaction tracking and order visibility, while accounting workflows were centralized for improved reconciliation, reporting, and financial transparency.",
        "HRMS capabilities enabled employee lifecycle management and workforce administration, helping Adorables streamline internal operations as the organization continued to grow.",
      ],
    },
    modulesTitle: "Five operational systems. One connected platform.",
    modules: [
      {
        title: "HRMS & Workforce Management",
        desc: "Employee operations digitized to support workforce growth and internal administration.",
        items: ["Employee lifecycle management", "Attendance and leave tracking", "HR administration workflows", "Department-level workforce visibility", "Operational accountability"],
      },
      {
        title: "Production Planning",
        desc: "Manufacturing workflows aligned with demand, material planning, and execution visibility.",
        items: ["Production scheduling", "Material requirement planning", "Work order management", "Manufacturing visibility", "Production tracking"],
      },
      {
        title: "Accounting & Finance",
        desc: "Financial operations centralized for stronger visibility and control.",
        items: ["Accounts payable and receivable", "Expense management", "Financial reporting", "Reconciliation workflows", "Profitability visibility"],
      },
      {
        title: "Purchase & Procurement",
        desc: "Buying workflows connected directly to stock and production requirements.",
        items: ["Supplier management", "Purchase workflows", "Procurement approvals", "Inventory-linked purchasing", "Vendor coordination"],
      },
      {
        title: "Sales & Selling Operations",
        desc: "Retail and transaction workflows streamlined for operational efficiency.",
        items: ["Sales order tracking", "Customer transaction visibility", "Invoice generation", "Order lifecycle tracking", "Revenue reporting"],
      },
    ],
    outcomes: {
      title: "An operational system built for scale",
      paragraphs: [
        "The ERP implementation enabled Adorables to move from fragmented operational coordination to a connected ecosystem where production, procurement, HR, accounting, and sales function through one platform.",
        "Production planning gained stronger visibility, procurement aligned better with operational demand, workforce administration became structured, and financial reporting became more centralized and transparent.",
        "The result was a scalable digital foundation capable of supporting Adorables' continued growth in baby products manufacturing and retail operations across India.",
      ],
    },
    stats: [
      { value: "5", label: "Connected Systems" },
      { value: "1", label: "Unified ERP Platform" },
      { value: "100%", label: "Centralized Workflows" },
      { value: "Real-time", label: "Production Tracking" },
    ],
    deliveredTitle: "Delivered at scale",
    delivered: [
      "HRMS for workforce and employee management",
      "Production planning and manufacturing coordination",
      "Centralized accounting and finance operations",
      "Purchase and procurement workflows",
      "Integrated selling and order management",
      "Real-time stock and inventory visibility",
      "Manufacturing-linked material planning",
      "Cross-department operational visibility",
      "Business reporting and operational analytics",
      "Unified ERP ecosystem for manufacturing and retail",
    ],
    techStack: ["ERPNext", "Frappe Framework", "React", "TypeScript", "Python", "REST APIs", "MariaDB", "Workflow Automation"],
  },

  "aerodynamic-aviation-solutions": {
    clientId: "aerodynamic-aviation-solutions",
    name: "Aerodynamic Aviation Solutions",
    sector: "Aviation Infrastructure",
    headline:
      "Building a centralized enterprise operations platform to unify procurement, sales, retail, human resources, and financial workflows for a leading aviation infrastructure provider.",
    metadata: {
      website: "https://aerodynamicuae.com/",
      websiteLabel: "aerodynamicuae.com",
      geography: "UAE",
      industry: "Aviation Infrastructure",
      platform: "Enterprise ERP",
    },
    challenge: {
      title: "Disconnected workflows hindering enterprise scale",
      paragraphs: [
        "Aerodynamic Aviation Solutions operates in the highly specialized sector of aviation infrastructure and airfield systems, where precision, timeliness, and financial accuracy are critical. However, managing enterprise operations across fragmented systems for procurement, sales, and HR created operational bottlenecks. Disconnected tools meant that supply chain data wasn't instantly reflected in financial reporting, and workforce management operated in a silo.",
        "Procurement of specialized aviation equipment requires rigorous quality checks and vendor tracking, which were difficult to manage without a centralized system. Similarly, sales and retail distribution lacked a unified connection to the overarching inventory, leading to delays in order fulfillment and forecasting inaccuracies.",
        "To support their enterprise scale, they needed to move away from isolated software and adopt a unified ERP ecosystem. A system that could seamlessly connect their complex procurement cycles, manage retail and sales distribution, track human resources, and consolidate financial accounting into a single source of truth.",
      ],
    },
    solution: {
      title: "A unified ERP architecture for aviation operations",
      paragraphs: [
        "A comprehensive enterprise resource planning (ERP) platform was architected to replace Aerodynamic's fragmented processes. The solution centralized their core operations (procurement, sales, accounting, and HRMS) into a cohesive digital environment tailored for the aviation infrastructure industry.",
        "The procurement and supply chain modules were tightly integrated with sales and retail operations, ensuring complete visibility from sourcing specialized airfield components to final delivery. Financial workflows were automated to provide real-time tracking of expenses, revenues, and profitability at both the project and enterprise levels. Every transaction now flows automatically into the general ledger, significantly reducing manual data entry and reconciliation time.",
        "Additionally, a complete Human Resource Management System (HRMS) was deployed to manage the entire employee lifecycle. From tracking attendance and processing automated payroll to evaluating performance, the HRMS links workforce operations directly to financial accounting, providing a true picture of operational costs.",
      ],
    },
    modulesTitle: "Six operational pillars. One connected enterprise.",
    modules: [
      {
        title: "Procurement & Supply Chain",
        desc: "End-to-end procurement workflows designed for specialized aviation equipment and airfield systems.",
        items: ["Supplier management and vendor analytics", "Purchase order automation", "Inventory receiving and quality inspection", "Material resource planning (MRP)", "Procurement approval workflows"],
      },
      {
        title: "Sales & Retail Operations",
        desc: "Integrated sales and distribution management connected directly to inventory and procurement.",
        items: ["Sales order processing and tracking", "Retail distribution management", "Pricing and discount controls", "Customer relationship tracking", "Real-time sales performance dashboards"],
      },
      {
        title: "Finance & Accounting",
        desc: "A centralized financial hub for complete enterprise cost, revenue, and profitability visibility.",
        items: ["General ledger automation", "Accounts payable and receivable", "Multi-currency transaction support", "Project-based profitability tracking", "Automated financial statement generation"],
      },
      {
        title: "HRMS & Workforce Management",
        desc: "Digitized human resources operations bridging the gap between recruitment, attendance, and payroll.",
        items: ["Employee lifecycle management", "Automated payroll processing", "Attendance and leave tracking", "Performance and evaluation workflows", "Workforce cost allocation"],
      },
      {
        title: "Inventory & Asset Control",
        desc: "Complete visibility over specialized aviation infrastructure stock and organizational assets.",
        items: ["Multi-warehouse inventory tracking", "Batch and serial number management", "Real-time stock movement history", "Low-stock automated alerts", "Enterprise asset lifecycle tracking"],
      },
      {
        title: "Enterprise Reporting Layer",
        desc: "Real-time business intelligence aggregating data across all operational departments.",
        items: ["Custom management dashboards", "Cross-departmental operational analytics", "Financial health monitoring", "Supply chain efficiency metrics", "Automated scheduled reports"],
      },
    ],
    outcomes: {
      title: "Streamlined operations built for the aviation sector",
      paragraphs: [
        "The implementation transformed Aerodynamic Aviation Solutions into a fully connected enterprise. By unifying procurement, sales, HR, and finance into a single ecosystem, the organization eliminated data silos and manual reconciliation processes.",
        "The seamless flow of information from the supply chain to accounting ensures real-time financial visibility, while the integrated HRMS streamlines workforce management. The new operational platform provides the scalability, accountability, and precision required to support complex aviation infrastructure projects across the UAE.",
      ],
    },
    stats: [
      { value: "1", label: "Unified ERP System" },
      { value: "360°", label: "Financial Visibility" },
      { value: "Zero", label: "Data Silos" },
      { value: "Full", label: "HRMS Integration" },
    ],
    deliveredTitle: "Delivered at scale",
    delivered: [
      "End-to-end procurement and supply chain automation",
      "Integrated sales and retail distribution management",
      "Centralized financial accounting and general ledger",
      "Comprehensive HRMS and automated payroll",
      "Real-time inventory and asset tracking",
      "Project-based profitability and cost allocation",
      "Cross-departmental management dashboards",
      "Automated inter-departmental workflows",
      "Role-based access and security controls",
      "Scalable architecture for future expansion",
    ],
    implementedTitle: "What we implemented",
    implemented: [
      "Procurement workflows",
      "Sales & retail operations",
      "Financial accounting",
      "HR & payroll management",
      "Inventory control",
      "Automated reporting",
      "Business intelligence dashboards",
      "Role-based permissions",
    ],
    techStack: ["ERP Framework", "React", "TypeScript", "Python", "MariaDB", "HRMS", "Procurement APIs", "Workflow Automation"],
  },

  "bab-al-khaleej": {
    clientId: "bab-al-khaleej",
    name: "Bab Al Khaleej",
    sector: "Trading & Distribution",
    headline:
      "Unifying trading, manufacturing, finance, and field sales into a single ERP ecosystem, replacing fragmented business processes with operational clarity.",
    metadata: {
      website: "https://www.babalkhaleejuae.com/",
      websiteLabel: "babalkhaleejuae.com",
      geography: "UAE",
      industry: "Trading & Manufacturing",
      platform: "ERPNext / Frappe",
    },
    challenge: {
      title: "Disconnected operations slowing business growth",
      paragraphs: [
        "Bab Al Khaleej was operating across multiple business functions (procurement, sales, accounting, inventory, manufacturing, HR, and customer management) without a fully connected operational backbone. Teams worked across disconnected systems, manual tracking processes, and fragmented records that created operational inefficiencies.",
        "Inventory visibility lacked real-time accuracy, finance teams faced reconciliation delays, and operational reporting required manual consolidation from multiple departments. Field sales operations also lacked mobility, limiting visibility into customer interactions and order tracking outside office systems.",
        "The company needed more than a standard ERP deployment. It required a deeply connected business platform capable of bringing every operational function into a single environment, from procurement to production, finance to customer relationships, and office operations to mobile van sales.",
      ],
    },
    solution: {
      title: "Building a unified operational engine with ERPNext",
      paragraphs: [
        "Lyseibug designed and implemented a customized ERPNext ecosystem tailored to Bab Al Khaleej's operational model, integrating procurement, selling, accounting, stock control, manufacturing, HRMS, CRM, and van sales into one centralized platform.",
        "Business operations that previously worked in silos were brought into a connected workflow. Procurement connects directly with stock movement, sales automatically update inventory and accounting, and manufacturing aligns with material planning and financial tracking.",
        "A dedicated van sales mobile application extended ERP access into the field, allowing teams to process customer orders, manage sales activity, and update transactions in real time.",
        "The implementation covered workflow configuration, module customization, process automation, reporting architecture, user permissions, staff onboarding, and deployment.",
      ],
    },
    modulesTitle: "Six operational pillars. One connected ERP.",
    modules: [
      {
        title: "Core Trading Operations",
        desc: "A unified commercial backbone connecting procurement, sales, inventory, and financial operations into one seamless workflow.",
        items: ["Purchase cycle management", "Sales order and invoicing workflows", "Multi-stage procurement approvals", "Customer and supplier management", "Real-time stock visibility"],
      },
      {
        title: "Inventory & Warehouse Intelligence",
        desc: "Complete stock visibility across warehouses with automated movement tracking and inventory accuracy.",
        items: ["Real-time stock monitoring", "Warehouse transfer workflows", "Batch and item-level tracking", "Low-stock alerts and replenishment planning", "Inventory valuation and reporting"],
      },
      {
        title: "Manufacturing & Production Control",
        desc: "Production planning and execution integrated directly with inventory, procurement, and accounting.",
        items: ["Bill of materials configuration", "Production planning and scheduling", "Raw material tracking", "Work order management", "Manufacturing cost visibility"],
      },
      {
        title: "Finance & Accounting Suite",
        desc: "Financial operations centralized into a single source of truth with automated bookkeeping and reporting.",
        items: ["Accounts payable and receivable", "General ledger automation", "Financial statement generation", "Expense and payment tracking", "Cash flow monitoring"],
      },
      {
        title: "Human Resource Management",
        desc: "Workforce management streamlined through digitized HR workflows and employee tracking.",
        items: ["Employee records management", "Attendance and leave tracking", "Payroll integration", "Performance monitoring", "Department-wise workforce reporting"],
      },
      {
        title: "CRM & Van Sales Mobility",
        desc: "A customer-first ecosystem combining CRM visibility with mobile-enabled van sales operations.",
        items: ["Lead and opportunity tracking", "Customer communication workflows", "Mobile van sales application", "Real-time order creation in field", "Sales team performance visibility"],
      },
    ],
    outcomes: {
      title: "A business operating as one system",
      paragraphs: [
        "The ERP transformation gave Bab Al Khaleej operational visibility across departments that previously worked independently.",
        "Procurement, inventory, finance, sales, and manufacturing now function through a shared system with synchronized data.",
        "Financial reporting became faster, inventory accuracy improved, and operational bottlenecks reduced through automation.",
        "The addition of a mobile van sales platform expanded ERP capabilities beyond office environments, giving field teams real-time access to customer and sales workflows.",
      ],
    },
    stats: [
      { value: "7+", label: "Business Functions Unified" },
      { value: "1", label: "Connected ERP Ecosystem" },
      { value: "100%", label: "Centralized Operations" },
      { value: "Mobile", label: "Van Sales Enabled" },
    ],
    deliveredTitle: "Delivered at scale",
    delivered: [
      "Buying and selling operations unified",
      "Integrated finance and accounting workflows",
      "Centralized inventory and warehouse management",
      "Manufacturing planning and production tracking",
      "HRMS and employee workflows",
      "CRM implementation with customer visibility",
      "Real-time reporting and dashboards",
      "Mobile-enabled van sales ecosystem",
      "Automated interdepartmental workflows",
      "Role-based access control",
    ],
    implementedTitle: "What we implemented",
    implemented: [
      "Buying management",
      "Selling workflows",
      "Accounting automation",
      "Stock management",
      "Manufacturing operations",
      "HRMS implementation",
      "CRM integration",
      "Van sale mobile app",
      "Real-time reporting",
      "Workflow automation",
      "Centralized business data",
      "Role-based permissions",
    ],
    techStack: ["ERPNext", "Frappe Framework", "React", "TypeScript", "Python", "REST APIs", "MariaDB", "Mobile App", "Workflow Automation"],
  },

  black22: {
    clientId: "black-22",
    name: "Black 22",
    sector: "Specialty Coffee Manufacturing & Retail",
    headline:
      "Unifying retail, production, finance, inventory, and workforce operations into a single intelligent system, purpose-built for a fast-growing specialty coffee brand.",
    metadata: {
      website: "https://www.black22.net/",
      websiteLabel: "black22.net",
      geography: "Bahrain",
      industry: "Coffee Manufacturing & Retail",
      platform: "ERPNext / Frappe",
    },
    challenge: {
      title: "Scaling a growing coffee brand without operational bottlenecks",
      paragraphs: [
        "Black 22 had evolved into a fast-growing specialty coffee brand with expanding retail operations, coffee production requirements, workforce management needs, and increasing transactional complexity. Managing procurement, sales, accounting, manufacturing, and stock movement across operational touchpoints required stronger process visibility and centralized control.",
        "Inventory synchronization between operational units, manufacturing visibility for roasted products, employee attendance tracking, and financial reporting workflows needed to operate through one connected system rather than fragmented tools and manual coordination.",
        "The business required more than software implementation. It needed an operational backbone capable of connecting retail, manufacturing, finance, and workforce processes into a single scalable ecosystem.",
      ],
    },
    solution: {
      title: "A unified operational layer for coffee retail and production",
      paragraphs: [
        "A customized ERPNext ecosystem was implemented to centralize Black 22's operational workflows, connecting procurement, sales, inventory, accounting, production, HR, and attendance systems into one streamlined platform.",
        "Buying and supplier management workflows were digitized to improve procurement visibility and inventory planning. Selling operations were integrated to provide centralized order and transaction management across business touchpoints.",
        "Manufacturing capabilities were implemented to streamline production workflows for roasted coffee operations, material planning, and stock consumption visibility, ensuring tighter control between procurement and production requirements.",
        "Accounting operations were consolidated to improve financial reporting, reconciliation, and operational visibility. HRMS capabilities enabled employee lifecycle management, while attendance data integration eliminated fragmented workforce tracking and improved operational accountability.",
      ],
    },
    modulesTitle: "Six connected systems. One operational ecosystem.",
    modules: [
      {
        title: "Buying Management",
        desc: "Centralized procurement workflows designed for vendor coordination and inventory planning.",
        items: ["Supplier and vendor management", "Purchase order workflows", "Procurement approvals", "Material requirement visibility", "Inventory-linked purchasing"],
      },
      {
        title: "Sales & Selling Operations",
        desc: "Connected sales workflows built for operational efficiency and transaction visibility.",
        items: ["Sales order management", "Invoice generation", "Customer transaction tracking", "Revenue visibility", "Sales reporting workflows"],
      },
      {
        title: "Accounting & Finance",
        desc: "A centralized financial system replacing fragmented accounting processes.",
        items: ["Accounts payable and receivable", "Expense tracking", "Financial reconciliation", "Profitability reporting", "Real-time financial visibility"],
      },
      {
        title: "Stock Management",
        desc: "Inventory intelligence designed for real-time operational control.",
        items: ["Warehouse stock visibility", "Material tracking", "Inventory movement monitoring", "Batch-level stock management", "Real-time inventory reporting"],
      },
      {
        title: "Manufacturing Operations",
        desc: "Production workflows streamlined for coffee manufacturing and operational efficiency.",
        items: ["Production planning", "Material consumption tracking", "Manufacturing workflows", "Production stock visibility", "Operational performance tracking"],
      },
      {
        title: "HRMS & Attendance Integration",
        desc: "Workforce management connected with integrated attendance visibility.",
        items: ["Employee lifecycle management", "Attendance data integration", "Workforce tracking", "Leave and HR administration", "Operational accountability reporting"],
      },
    ],
    outcomes: {
      title: "A scalable operational foundation",
      paragraphs: [
        "The ERP implementation enabled Black 22 to move from fragmented operational workflows to a connected system where procurement, inventory, production, finance, and workforce management operate through a unified platform.",
        "Manufacturing and stock workflows gained stronger visibility, accounting processes became centralized, attendance tracking became integrated, and leadership gained better operational insight across departments.",
        "The result was a scalable digital infrastructure capable of supporting Black 22's continued growth in specialty coffee retail and production operations.",
      ],
    },
    stats: [
      { value: "6+", label: "Connected Systems" },
      { value: "1", label: "Unified ERP Platform" },
      { value: "100%", label: "Centralized Workflows" },
      { value: "Real-time", label: "Production Tracking" },
    ],
    deliveredTitle: "Delivered at scale",
    delivered: [
      "End-to-end procurement and buying workflows",
      "Integrated selling and operational transaction management",
      "Centralized accounting and finance operations",
      "Real-time stock visibility and inventory management",
      "Manufacturing workflows for production operations",
      "HRMS for employee and workforce administration",
      "Attendance data integration and workforce tracking",
      "Cross-department operational visibility",
      "Automated reporting and business insights",
      "Unified ERP ecosystem across retail and production",
    ],
    techStack: ["ERPNext", "Frappe Framework", "React", "TypeScript", "Python", "REST APIs", "MariaDB", "Workflow Automation"],
  },

  floreat: {
    clientId: "floreat",
    name: "Floreat",
    sector: "Engineering & Pre-Engineered Buildings",
    headline:
      "Transforming engineering estimation into a structured, intelligent, and approval-driven workflow, reducing manual effort while improving speed, accuracy, and decision-making.",
    metadata: {
      website: "https://www.floreat.in/",
      websiteLabel: "floreat.in",
      geography: "India",
      industry: "Pre-Engineered Buildings & Engineering Solutions",
      platform: "Custom Estimation Platform",
    },
    challenge: {
      title: "Engineering estimates slowed by manual complexity",
      paragraphs: [
        "Floreat operates in the highly precision-driven domain of pre-engineered building solutions, where engineering estimates directly influence project feasibility, cost planning, material utilization, and operational efficiency. Creating estimates manually across complex engineering inputs introduced operational delays, inconsistencies, and dependency on individual expertise.",
        "Estimation workflows lacked structured standardization, making it difficult to maintain consistency across projects. Multi-level approvals required manual coordination, revision history was difficult to track, and engineering teams had limited visibility into previous modifications or optimization opportunities.",
        "The organization required more than estimation software. It needed a centralized engineering intelligence platform capable of standardizing workflows, improving accuracy, streamlining approvals, and reducing engineering effort without sacrificing precision.",
      ],
    },
    solution: {
      title: "An intelligent estimation ecosystem for engineering operations",
      paragraphs: [
        "A custom engineering estimation platform was designed and implemented to centralize the creation, management, optimization, and approval of engineering estimates for pre-engineered building projects.",
        "The platform introduced advanced estimation workflows powered by structured engineering inputs, enabling teams to generate estimates through standardized logic rather than fragmented manual calculations. This significantly improved consistency while reducing operational dependency on manual effort.",
        "Multi-level approval workflows were integrated to ensure engineering estimates passed through structured authorization chains before finalization. Edit tracking and complete audit history created full visibility into estimate revisions, enabling stronger accountability and decision transparency.",
        "To improve engineering efficiency, AI-based optimization capabilities were introduced to analyze estimation patterns, suggest material improvements, and identify cost optimization opportunities. Intelligent recommendation engines supported better decision-making by improving estimate accuracy while reducing unnecessary material overhead.",
      ],
    },
    modulesTitle: "Six engineering systems. One intelligent workflow.",
    modules: [
      {
        title: "Engineering Estimation Engine",
        desc: "A centralized estimation layer designed for pre-engineered building calculations and project planning.",
        items: ["Estimate creation workflows", "Project-wise engineering calculations", "Structured estimate management", "Standardized engineering logic", "Estimate lifecycle visibility"],
      },
      {
        title: "Structured Data Input System",
        desc: "Advanced engineering input mechanisms built to improve estimation consistency and precision.",
        items: ["Engineering parameter inputs", "Structured project configurations", "Material requirement inputs", "Validation workflows", "Data consistency management"],
      },
      {
        title: "Approval & Authorization Workflow",
        desc: "Multi-level approvals designed for controlled engineering validation.",
        items: ["Role-based approvals", "Multi-stage authorization", "Estimate validation workflow", "Approval visibility", "Decision accountability"],
      },
      {
        title: "Audit Trail & Edit Tracking",
        desc: "Complete revision transparency across engineering workflows.",
        items: ["Full change history", "Edit tracking", "Version monitoring", "Estimate comparison visibility", "Revision accountability"],
      },
      {
        title: "AI Optimization Engine",
        desc: "Intelligent estimation support designed to improve speed and precision.",
        items: ["AI-based estimate optimization", "Engineering recommendation engine", "Pattern analysis", "Efficiency improvements", "Smart estimation assistance"],
      },
      {
        title: "Cost & Material Suggestion System",
        desc: "Optimization intelligence focused on reducing waste and improving cost efficiency.",
        items: ["Material optimization suggestions", "Cost reduction recommendations", "Resource utilization insights", "Estimate refinement assistance", "Operational efficiency improvements"],
      },
    ],
    outcomes: {
      title: "A smarter approach to engineering estimation",
      paragraphs: [
        "The custom implementation transformed Floreat's estimation workflows from manually intensive processes into a structured and intelligent engineering ecosystem.",
        "Engineering teams gained stronger consistency, approval workflows became standardized, edit tracking improved transparency, and AI-powered optimization reduced inefficiencies in material planning and cost estimation.",
        "The result was a scalable engineering platform capable of improving estimate accuracy, reducing manual effort, accelerating approvals, and enabling more intelligent decision-making for pre-engineered building projects.",
      ],
    },
    stats: [
      { value: "AI", label: "Powered" },
      { value: "Multi", label: "Approval Levels" },
      { value: "Full", label: "Audit Trail" },
      { value: "Centralized", label: "Estimation" },
    ],
    deliveredTitle: "Delivered at scale",
    delivered: [
      "Engineering estimation platform for pre-engineered buildings",
      "Structured estimate creation workflows",
      "Advanced engineering data input system",
      "Multi-level approval and authorization workflows",
      "Edit tracking and full audit history",
      "AI-powered estimate optimization",
      "Material and cost suggestion engine",
      "Improved estimation accuracy",
      "Reduced manual engineering effort",
      "Centralized estimate management ecosystem",
      "Pattern analysis for optimization",
      "Intelligent recommendation engines",
    ],
    implementedTitle: "What we implemented",
    implemented: [
      "Engineering estimation engine",
      "Structured data input system",
      "Approval & authorization workflow",
      "Audit trail & edit tracking",
      "AI optimization engine",
      "Cost & material suggestion system",
      "Estimate creation workflows",
      "Multi-stage authorization",
      "Full change history",
      "Pattern analysis capabilities",
    ],
    techStack: ["Custom Enterprise Platform", "AI/ML Engine", "React", "TypeScript", "Python", "PostgreSQL", "REST APIs", "Real-time Sync"],
  },

  mappbee: {
    clientId: "mappbee",
    name: "Mappbee",
    sector: "Fleet & Logistics Technology",
    headline:
      "Engineering a unified fleet intelligence platform, connecting finance, fleet operations, employee performance, and real-time hardware data into a single operational ecosystem.",
    metadata: {
      website: "https://mappbee.com/",
      websiteLabel: "mappbee.com",
      geography: "UAE",
      industry: "Fleet Technology & Logistics Operations",
      platform: "ERPNext + Custom",
    },
    challenge: {
      title: "Fleet operations fragmented across disconnected systems",
      paragraphs: [
        "Mappbee operates in a highly operational environment where fleet movement, vehicle monitoring, financial tracking, workforce performance, and route optimization must work in synchronization. Managing these functions through fragmented tools created operational silos, disconnected reporting, and limited visibility into real-time business performance. According to the enterprise overview, disconnected teams, data fragmentation, and dependency on multiple systems created operational friction across finance, HR, maintenance, and operations.",
        "Vehicle monitoring lacked a unified operational layer capable of consolidating live tracking, route performance, and fleet analytics. Financial operations required deeper visibility into operational expenses and revenue tracking, while employee management workflows needed stronger attendance and performance monitoring. Fleet intelligence also required direct hardware integration to capture operational data in real time. The uploaded enterprise architecture highlights a need for centralized GPS, IoT, maintenance, finance, and workforce systems operating through one platform.",
        "The organization needed more than operational software. It required a custom-built enterprise system capable of connecting physical hardware, fleet intelligence, employee operations, and financial management into a single source of truth.",
      ],
    },
    solution: {
      title: "A unified enterprise operating system for fleet intelligence",
      paragraphs: [
        "A custom business management system was architected and developed to centralize Mappbee's operational workflows, combining accounting, finance tracking, fleet monitoring, employee management, route analytics, and device-level integrations into one connected platform.",
        "The accounting and finance ecosystem was tailored specifically for internal operational requirements, enabling detailed expense and revenue tracking with real-time financial visibility. Operational cost centers were structured to provide deeper insight into vehicle-level profitability, route performance, and operational efficiency. The enterprise documentation outlines granular cost tracking and automated operational finance visibility for fleet performance.",
        "Fleet tracking capabilities were developed to provide live vehicle monitoring, route playback, usage tracking, and operational analytics. Hardware-integrated telemetry enabled device-level data capture, supporting vehicle monitoring, sensor intelligence, and real-time operational visibility through centralized dashboards. The architecture integrates GPS, IoT sensor intelligence, and operational tracking into a single ecosystem.",
        "Employee management workflows were integrated with attendance and performance tracking systems, creating stronger operational accountability and workforce visibility. Real-time synchronization between hardware devices and backend systems ensured operational data flowed seamlessly across departments without manual intervention. The enterprise workflow demonstrates automated synchronization between operational events, maintenance, payroll, and finance systems.",
      ],
    },
    modulesTitle: "Six intelligent systems. One operational command center.",
    modules: [
      {
        title: "Accounting & Financial Operations",
        desc: "A tailored accounting ecosystem designed for operational finance visibility and cost control.",
        items: ["Custom financial workflows", "Expense and revenue tracking", "Vehicle-level cost allocation", "Profitability reporting", "Real-time financial visibility"],
      },
      {
        title: "Fleet Tracking & Vehicle Intelligence",
        desc: "Real-time fleet visibility built for vehicle monitoring and operational control.",
        items: ["Live GPS tracking", "Vehicle monitoring", "Route playback history", "Usage tracking", "Fleet performance analytics"],
      },
      {
        title: "Route & Operational Analytics",
        desc: "Operational intelligence designed to optimize movement and performance.",
        items: ["Route performance tracking", "Operational efficiency analytics", "Travel behavior monitoring", "Performance insights", "Real-time operational reporting"],
      },
      {
        title: "Employee Management System",
        desc: "Workforce visibility connected directly to operational performance.",
        items: ["Employee lifecycle management", "Attendance tracking", "Performance monitoring", "Operational accountability", "Payroll-linked workforce insights"],
      },
      {
        title: "Custom Hardware Integration",
        desc: "Physical devices integrated directly into the operational ecosystem.",
        items: ["Device-level data capture", "IoT hardware integration", "Vehicle sensor intelligence", "Real-time telemetry", "Connected operational monitoring"],
      },
      {
        title: "Real-Time Synchronization Layer",
        desc: "A centralized backend synchronization engine eliminating operational silos.",
        items: ["Real-time backend syncing", "Cross-system data flow", "Automated operational updates", "Integrated reporting", "Unified business visibility"],
      },
    ],
    outcomes: {
      title: "An enterprise fleet system built for operational scale",
      paragraphs: [
        "The custom implementation transformed Mappbee from fragmented operational processes into a connected enterprise ecosystem where finance, fleet monitoring, workforce management, and operational analytics function through one intelligent platform.",
        "Real-time fleet visibility improved significantly, financial operations gained stronger cost intelligence, employee performance tracking became structured, and hardware integrations enabled seamless operational synchronization between field devices and backend systems.",
        "The result was a scalable digital infrastructure capable of supporting enterprise-grade fleet operations with real-time intelligence, operational visibility, and data-driven decision-making. The enterprise strategy document describes the platform as a 'single source of truth' connecting operations, finance, and workforce systems.",
      ],
    },
    stats: [
      { value: "1", label: "Unified Platform" },
      { value: "100%", label: "Real-Time Tracking" },
      { value: "IoT", label: "Hardware Integrated" },
      { value: "Full", label: "Cost Visibility" },
    ],
    deliveredTitle: "Delivered at scale",
    delivered: [
      "Custom accounting system for internal financial operations",
      "Detailed finance tracking and operational cost visibility",
      "Fleet tracking and real-time vehicle monitoring",
      "Route analytics and operational intelligence",
      "Vehicle usage and performance tracking",
      "Employee management system",
      "Attendance and workforce performance monitoring",
      "Custom hardware integration",
      "Device-level operational data capture",
      "Real-time synchronization with backend systems",
      "Operational dashboards and reporting",
      "Unified business intelligence across fleet operations",
    ],
    implementedTitle: "What we implemented",
    implemented: [
      "Custom accounting system",
      "Operational cost visibility",
      "Fleet tracking monitoring",
      "Route analytics intelligence",
      "Employee management",
      "Workforce performance tracking",
      "Custom hardware integration",
      "Device-level data capture",
      "Real-time synchronization",
      "Unified business intelligence",
    ],
    techStack: ["ERPNext Framework", "Custom Hardware Integration", "IoT Sensor APIs", "React", "TypeScript", "Python", "MariaDB", "Real-time Telemetry"],
  },

  "ssmpoly": {
    clientId: "ssm-polytechnic",
    name: "SSM Polytechnic",
    sector: "Education Technology",
    headline:
      "From disconnected spreadsheets to a fully unified campus, rebuilding institutional operations from the ground up with CampusControl ERP.",
    metadata: {
      website: "https://www.ssmpoly.ac.in/",
      websiteLabel: "ssmpoly.ac.in",
      geography: "Kerala, India",
      industry: "Polytechnic Education",
      platform: "ERPNext / Frappe",
    },
    challenge: {
      title: "A growing institution held back by its own processes",
      paragraphs: [
        "SSM Polytechnic was managing hundreds of students, dozens of faculty members, and multi-department administrative workflows all without a single connected system. Attendance was tracked manually, examination records lived in spreadsheets, fee collection had no real-time reconciliation, and student document requests involved physical paperwork routed across multiple offices.",
        "The consequences were predictable: delayed approvals, lost records, duplicated data entry, and zero institutional visibility. Leadership couldn't see real-time performance metrics. Finance officers couldn't track defaulters without manual ledger reviews. Faculty had no centralized tool for marking attendance, entering marks, or monitoring student progress. Students had no self-service access to their own academic data.",
        "The institution needed more than software; it needed an operational overhaul. A single platform capable of digitizing every workflow, connecting every stakeholder, and giving leadership the intelligence to run a modern institution.",
      ],
    },
    solution: {
      title: "CampusControl rebuilt from the inside out",
      paragraphs: [
        "Lyseibug designed and deployed CampusControl, a deeply customized ERP built on ERPNext and Frappe, purpose-engineered for the way polytechnic institutions actually operate.",
        "Every user type got a purpose-built experience. Faculty can mark attendance by batch and period, enter internal marks, track syllabus completion, and monitor individual student performance.",
        "Students access a mobile-first portal to view attendance, results, timetables, course materials, placement listings, and submit requests for gate passes or certificates.",
        "Lyseibug owned the entire implementation, from requirement analysis and solution architecture to workflow configuration, portal development, role-based access control, automation engineering, testing, deployment, and staff onboarding.",
      ],
    },
    modulesTitle: "Six systems. One coherent platform.",
    modules: [
      {
        title: "Academic Lifecycle Engine",
        desc: "Every academic operation, from program setup to final results, runs through a single connected system.",
        items: ["Program & course configuration", "Automated timetable generation", "Batch-wise attendance tracking", "Internal marks entry and approval", "Semester result processing and publication"],
      },
      {
        title: "Faculty Operations Portal",
        desc: "Built to eliminate the administrative burden on instructors so they can focus on teaching.",
        items: ["One-click attendance marking", "Inline internal marks entry", "Live syllabus completion tracking", "Student performance and risk flags", "Survey creation and requisition management"],
      },
      {
        title: "Student Self-Service Platform",
        desc: "A mobile-first hub that gives students complete control over their academic life without going to the office.",
        items: ["Live attendance and result access", "Timetable, resources, and announcements", "Gate pass and placement applications", "Automated notifications and reminders", "Offline mode for low-connectivity access"],
      },
      {
        title: "Fee Management System",
        desc: "A full financial operations module: no more manual ledgers, no more reconciliation headaches.",
        items: ["Bulk fee invoice generation by batch", "Real-time outstanding payment tracking", "Automated defaulter identification and alerts", "End-of-period reconciliation workflows", "Finance analytics and collection dashboards"],
      },
      {
        title: "Certificate & Clearance Automation",
        desc: "Multi-department approval chains that eliminate physical paperwork entirely.",
        items: ["TC, SSLC, and bonafide certificate requests", "Digital hall ticket issuance", "Caution deposit clearance workflow", "Library and department sign-off routing", "Automated certificate generation on approval"],
      },
      {
        title: "Institutional Governance Layer",
        desc: "Real-time operational intelligence for leadership, so the institution runs on transparent data rather than intuition.",
        items: ["Student academic performance analytics", "Faculty attendance and productivity metrics", "Institutional attendance compliance reports", "Fee collection and revenue tracking", "Cross-department KPI dashboards for Principal"],
      },
    ],
    outcomes: {
      title: "A campus that runs itself",
      paragraphs: [
        "CampusControl didn't just digitize SSM Polytechnic; it restructured how the institution operates at every level.",
        "Manual paperwork is gone. Approval bottlenecks are automated. Students get instant access to their own data.",
        "Attendance that once required manual registers now happens digitally in seconds.",
        "Certificate requests that took days of physical routing now complete in hours.",
        "The architecture is modular and built to grow.",
      ],
    },
    stats: [
      { value: "95+", label: "Custom DocTypes Built" },
      { value: "11", label: "Integrated Modules" },
      { value: "6", label: "Role-Based Portals" },
      { value: "100%", label: "Paperless Workflows" },
    ],
    deliveredTitle: "Delivered at scale",
    delivered: [
      "95+ customized DocTypes",
      "11 integrated institutional modules",
      "6-role access ecosystem",
      "Student & faculty self-service portals",
      "Fully automated attendance workflows",
      "End-to-end digital certificate lifecycle",
      "Real-time fee management and reporting",
      "Placement management with tracking",
      "Live institutional KPI dashboards",
      "Automated multi-stage approval workflows",
    ],
    implementedTitle: "Key features",
    implemented: [
      "Complete academic lifecycle management",
      "Six dedicated role portals",
      "Attendance automation",
      "Assessment workflows",
      "Fee management",
      "Digital certificate workflows",
      "Placement management",
      "Gate pass system",
      "Student clubs & activity management",
      "Procurement workflows",
      "Institutional dashboards",
      "Offline student portal",
      "SMS & app notifications",
      "Role-based permissions",
    ],
    techStack: ["ERPNext v15", "Frappe Framework", "React", "TypeScript", "Python", "Tailwind CSS", "MariaDB", "REST APIs", "WebSockets", "Zustand", "Vite"],
  },

  "universal-rubber-belt": {
    clientId: "universal-rubber-belt",
    name: "Universal Rubber Belt",
    sector: "Manufacturing ERP",
    headline:
      "From disconnected production floors to one connected system, linking planning, inventory, finance, workforce, and industrial machinery on a customized ERPNext platform.",
    metadata: {
      geography: "Dubai, UAE",
      industry: "Industrial Rubber & Belt Manufacturing",
      platform: "ERPNext / Frappe",
    },
    challenge: {
      title: "Managing complex manufacturing operations",
      paragraphs: [
        "Universal Rubber Belt Manufacturing operates in a complex industrial environment where production accuracy, inventory control, material utilization, and operational coordination are critical. Multiple manufacturing stages require seamless coordination between raw material procurement, production planning, shop-floor operations, quality control, warehouse management, and finished goods dispatch.",
        "The business needed a centralized platform to connect these operations while maintaining accurate financial records, inventory valuation, employee administration, payroll, and regulatory compliance. Production information generated by industrial machinery also needed to be collected, processed, and synchronized with business transactions, reducing manual data handling and improving production visibility.",
        "The objective was more than a conventional ERP implementation. It was a connected digital infrastructure designed around the company's actual manufacturing workflows.",
      ],
    },
    solution: {
      title: "A customized manufacturing ERP ecosystem",
      paragraphs: [
        "Lyseibug implemented and customized ERPNext to create a centralized platform connecting the company's core business and manufacturing operations. The implementation covered financial accounting, UAE VAT, HRMS, payroll, procurement, sales, inventory, warehouse management, and manufacturing processes.",
        "Custom manufacturing workflows were developed to support production planning, material requirement calculations, work order execution, quality inspections, and finished goods management.",
        "A dedicated machinery API integration service retrieves machine-generated operational data, processes and validates it, and synchronizes relevant production records with ERPNext through its APIs. Custom dashboards and operational modules add visibility into manufacturing activities, stock movements, warehouse operations, and business performance.",
      ],
    },
    modulesTitle: "Six core areas of digital transformation",
    modules: [
      {
        title: "Manufacturing & Production Management",
        desc: "Customized manufacturing workflows designed to manage production activities from planning to finished goods.",
        items: ["Production planning and scheduling", "Sales-order-driven production planning", "Material Requirement Planning (MRP)", "Bill of Materials (BOM) management", "Work order and production execution", "Multi-stage manufacturing operations", "Production tracking and monitoring", "Production material requirements and availability"],
      },
      {
        title: "Inventory & Warehouse Management",
        desc: "Improving inventory accuracy, material traceability, warehouse coordination, and stock visibility.",
        items: ["Raw material and finished goods management", "Batch and lot tracking", "FIFO-based inventory operations", "Barcode-based stock identification", "Warehouse movement management", "Stock reconciliation and valuation", "Production-linked material consumption", "Finished goods and dispatch coordination"],
      },
      {
        title: "Accounting, Finance & UAE VAT",
        desc: "Centralizing financial operations with configurations tailored to the UAE business environment.",
        items: ["General ledger and financial accounting", "Accounts payable and receivable", "UAE VAT configuration", "Purchase and sales tax management", "Multi-currency transactions", "Payment and bank reconciliation", "Expense and cost management", "Financial statements and reporting", "Inventory valuation integration"],
      },
      {
        title: "HRMS & UAE Payroll Management",
        desc: "Customizing workforce management and payroll operations to support employee administration and shift-based manufacturing activities.",
        items: ["Employee lifecycle management", "Attendance and shift management", "Biometric attendance integration", "Shift-based attendance processing", "Leave and holiday management", "Salary structure configuration", "UAE payroll customization", "Overtime calculations", "Salary processing and reporting"],
      },
      {
        title: "Procurement & Sales Operations",
        desc: "Connecting customer demand, purchasing activities, inventory availability, and production requirements.",
        items: ["Customer and supplier management", "Sales order processing", "Purchase order management", "Procurement workflows", "Supplier coordination", "Sales and purchase invoicing", "Inventory-linked procurement", "Order and delivery tracking", "Sales and operational reporting"],
      },
      {
        title: "Industrial Machinery API Integration",
        desc: "Connecting industrial machinery with the ERP ecosystem through API-based integration and automated data synchronization.",
        items: ["Direct integration with machinery APIs", "Dedicated machine data integration service", "Automated retrieval of machine-generated information", "Production data processing and validation", "Data transformation and mapping", "ERPNext API integration", "Automated production record synchronization", "Machine-related operational data management", "Integration monitoring and error handling"],
      },
    ],
    lifecycle: {
      title: "Connecting the manufacturing lifecycle",
      intro:
        "The customized platform connects each stage of the manufacturing lifecycle within one centralized ERP environment, from customer demand to finished goods dispatch.",
      steps: [
        "Sales orders establish customer requirements.",
        "Production planning evaluates material requirements and availability.",
        "Procurement workflows support material replenishment.",
        "Manufacturing operations coordinate production activities.",
        "Machinery APIs provide production-related information to the integration service.",
        "The integration service processes and synchronizes relevant data with ERPNext.",
        "Quality control and warehouse workflows support finished goods management.",
        "Dispatch and delivery workflows manage order fulfillment.",
        "Financial transactions maintain accounting and inventory valuation records.",
      ],
    },
    outcomes: {
      title: "Connected industrial operations",
      paragraphs: [
        "The implementation establishes a digital foundation that connects manufacturing operations with enterprise business management. Custom manufacturing workflows support production requirements, while integrated inventory and warehouse processes improve stock visibility and traceability.",
        "The machinery API integration service extends ERPNext beyond conventional business transactions by enabling automated collection and synchronization of machine-generated production information. Financial operations, UAE VAT, workforce management, and operational reporting are managed through a single centralized platform.",
      ],
    },
    stats: [
      { value: "6", label: "Core Operating Areas" },
      { value: "1", label: "Unified ERP Environment" },
      { value: "API", label: "Machinery Data Integration" },
      { value: "UAE", label: "VAT & Payroll Compliance" },
    ],
    deliveredTitle: "Project deliverables",
    delivered: [
      "Customized ERPNext implementation",
      "Manufacturing and production management",
      "Sales-order-driven production planning",
      "Material Requirement Planning and BOM management",
      "Inventory and warehouse management",
      "Batch and barcode-based stock operations",
      "UAE VAT and financial accounting",
      "HRMS and customized UAE payroll",
      "Biometric attendance and shift management",
      "Industrial machinery API integration",
      "Dedicated machine data integration service",
      "Automated production data synchronization",
      "NetSuite data migration",
      "Custom manufacturing dashboards",
      "Quality control and dispatch workflows",
      "Procurement and sales automation",
      "Business reporting and operational analytics",
    ],
    implementedTitle: "Key features",
    implemented: [
      "Production planning and MRP",
      "Batch, lot and barcode stock tracking",
      "UAE VAT and financial accounting",
      "Biometric attendance and UAE payroll",
      "Sales and purchase automation",
      "Machinery API integration",
      "Automated production data sync",
      "Custom manufacturing dashboards",
    ],
    techStack: ["ERPNext", "Frappe Framework", "Python", "REST APIs", "Custom Integration Services"],
  },

  "fajy-advertising": {
    clientId: "fajy-advertising",
    name: "FAJY Advertising",
    sector: "Commercial Signage Manufacturing & Installation",
    headline:
      "Digitizing custom signage quoting, material planning, procurement, workshop fabrication, installation, and compliant finance into one connected system, built for a fast-growing commercial signage company in Saudi Arabia.",
    metadata: {
      website: "https://fajyadvertising.com/",
      websiteLabel: "fajyadvertising.com",
      geography: "Saudi Arabia",
      industry: "Commercial Signage Manufacturing & Installation",
      platform: "ERPNext / Frappe",
    },
    challenge: {
      title: "Managing custom signage projects without operational disconnect",
      paragraphs: [
        "FAJY Advertising specializes in custom, make-to-order commercial signage, including 3D outdoor and indoor illuminated letters, aluminum composite panel cladding facades, CNC decorative fabrication, and outdoor power supply systems backed by warranty coverage. Because every project is built to unique site dimensions and client artwork, managing operations across separate tools, spreadsheets, and paper handovers created operational friction.",
        "Teams needed real-time visibility from the initial client inquiry and 3D mockup all the way through raw material shortages, vendor purchasing, workshop fabrication, site dispatch, and final settlement. Without a connected system, tracking material consumption against quoted prices, separating raw materials from finished goods, and monitoring installed component warranties required constant manual follow-up.",
        "The business required more than standard accounting software. It needed a unified operational ecosystem capable of connecting CRM, dimension-based quoting, material planning, procurement, workshop execution, site fulfillment, and finance on one scalable platform.",
      ],
    },
    solution: {
      title: "A connected ERP foundation for end-to-end signage operations",
      paragraphs: [
        "A customized ERPNext and Frappe implementation was deployed to centralize FAJY Advertising's project lifecycle, connecting CRM, 3D artwork quotations, material requirement planning, procurement, workshop operations, dispatch, site installation, accounting, and e-invoicing readiness into one integrated platform.",
        "At the core of the system is an interactive 12-stage project lifecycle tracker with sequential approvals and checkpoints. Each project progresses step-by-step from initial inquiry to completed site handover, ensuring no stage is skipped and giving teams instant clarity on where every active job stands.",
        "Custom quotation workflows synchronize signage dimensions, area-based pricing, and visual mockup attachments directly into standardized orders, while automated material planning calculates raw material shortages and drives purchasing straight into raw material stores. Finished signage is routed through dedicated quality checklists and delivery documentation to keep inventory accurate.",
        "Financial control is built into every stage, with structured advance and balance payment tracking, live per-project profitability visibility, VAT automation, e-invoicing support, and automated warranty tracking for installed power supplies.",
      ],
    },
    modulesTitle: "Five operational systems. One connected platform.",
    modules: [
      {
        title: "CRM, Quoting & 3D Design Management",
        desc: "Client inquiries, dimension-based pricing, and visual approvals digitized from the first touchpoint.",
        items: [
          "Lead capture with site details and project requirements",
          "Custom dimension-based job tables with automatic area calculation",
          "3D mockup, illumination preview, and technical drawing attachments",
          "Automatic sync into standardized order line items with tax calculation",
          "Branded bilingual (Arabic & English) PDF quotations with payment and warranty terms",
        ],
      },
      {
        title: "Production Planning & Workshop Control",
        desc: "Make-to-order fabrication structured with approval gates and live operation tracking.",
        items: [
          "Custom material requirement planning per project",
          "Raw material availability and shortage calculations before purchasing",
          "Management approval workflow unlocking procurement and production",
          "Workshop checklists covering cutting, fabrication, finishing, wiring, and quality checks",
          "Interactive 12-stage sequential project lifecycle tracker",
        ],
      },
      {
        title: "Purchase, Procurement & Inventory",
        desc: "Buying and stock workflows tightly linked to project demand and warehouse controls.",
        items: [
          "Shortage-driven purchase order creation directly from approved material plans",
          "Streamlined supplier invoicing with automated stock receipt workflows",
          "Structured routing between raw material stores and finished goods warehouses",
          "Perpetual inventory accounting aligned with inventory asset accounts",
          "Vendor coordination and real-time raw material stock visibility",
        ],
      },
      {
        title: "Sales, Dispatch & Site Installation",
        desc: "Order execution, factory quality checks, and on-site handovers unified end to end.",
        items: [
          "Sales order automation with live advance payment and margin summaries",
          "Pre-dispatch checklists tracking transport and installation teams",
          "Delivery documentation tied strictly to finished goods inventory",
          "Site installation fulfillment with photo documentation and handover logs",
          "Client sign-off, satisfaction tracking, and hardware serial number capture",
        ],
      },
      {
        title: "Accounting, Finance & Compliance",
        desc: "Centralized financial control tailored for project-based businesses in Saudi Arabia.",
        items: [
          "Structured advance deposit and final balance settlement workflows",
          "Automated payment schedule reconciliation and receipt tracking",
          "E-invoicing and standard VAT compliance workflows",
          "Real-time project profitability and gross margin reporting",
          "Automated warranty register with expiry tracking and alerts",
        ],
      },
    ],
    outcomes: {
      title: "An operational system built for scale",
      paragraphs: [
        "The ERP implementation enabled FAJY Advertising to move from fragmented manual coordination to a connected platform where sales, design, procurement, workshop fabrication, installation, and finance operate from a single source of truth.",
        "Every project now follows a transparent, auditable 12-stage workflow, reducing missed handoffs, aligning purchasing strictly with actual material shortages, keeping inventory and financial ledgers synchronized, and giving leadership immediate visibility into job profitability and warranty obligations.",
        "The result is a scalable digital foundation built to support FAJY Advertising's continued growth in commercial signage manufacturing and installation across Saudi Arabia.",
      ],
    },
    stats: [
      { value: "12", label: "Lifecycle Stages" },
      { value: "5", label: "Connected Systems" },
      { value: "1", label: "Unified ERP Platform" },
      { value: "Real-time", label: "Project Profitability" },
    ],
    deliveredTitle: "Delivered at scale",
    delivered: [
      "Interactive 12-stage sequential project lifecycle tracker",
      "Dimension-based quoting with 3D mockup attachments and branded PDFs",
      "Custom material requirement planning and approval workflow",
      "Workshop fabrication checklists and quality-controlled dispatch",
      "Shortage-linked procurement and perpetual inventory management",
      "Structured warehouse routing across raw materials and finished goods",
      "Site installation fulfillment with photo documentation and client sign-off",
      "Advance deposit, balance settlement, and live project P&L tracking",
      "Compliant VAT and e-invoicing automation",
      "Automated warranty register and expiry reporting",
    ],
    techStack: ["ERPNext", "Frappe Framework", "Python", "JavaScript", "MariaDB", "Jinja", "REST APIs", "Workflow Automation"],
  },

  "al-hawy": {
    clientId: "al-hawy",
    name: "AL Hawy",
    sector: "Auto Spare Parts Retail & Wholesale",
    headline:
      "Digitizing point-of-sale billing, spare parts inventory, purchasing, VAT accounting, and customer operations into one connected system, built to support a fast-growing auto spare parts business.",
    metadata: {
      geography: "Saudi Arabia",
      industry: "Auto Spare Parts Retail & Wholesale",
      platform: "ERPNext / Frappe & Custom POS",
    },
    challenge: {
      title: "Managing high-volume spare parts operations without operational disconnect",
      paragraphs: [
        "AL Hawy operates in the fast-paced automotive spare parts market, managing thousands of individual components across diverse vehicle models, OEM part numbers, tool numbers, and supplier catalogs. As transaction volume grew across retail counter sales, wholesale quotations, and vendor purchasing, relying on disconnected tools created bottlenecks at the counter and gaps in stock and financial visibility.",
        "Counter staff needed to locate exact spare parts within seconds using part numbers, vehicle compatibility, or barcodes, while maintaining consistent pricing and visibility into past customer transactions. At the same time, management required centralized control over supplier bills, purchase orders, customer credit balances, daily shift reconciliation, and regional VAT reporting.",
        "The business required more than standard off-the-shelf billing software. It needed a unified operational ecosystem capable of connecting high-speed POS billing, spare parts inventory, procurement, finance, and customer operations into one scalable platform.",
      ],
    },
    solution: {
      title: "A connected ERP and custom POS foundation for auto spare parts operations",
      paragraphs: [
        "A customized ERPNext implementation paired with a purpose-built web POS application was deployed to centralize AL Hawy's daily operations, connecting point-of-sale billing, inventory, purchasing, accounting, quotations, and reporting into one integrated system.",
        "Counter billing was engineered for speed and accuracy, featuring instant multi-field catalog search across thousands of spare parts, built-in pricing guardrails, historical sales pricing lookup, shift management, and bilingual (English/Arabic) invoice printing.",
        "Purchasing and supplier workflows were digitized end-to-end, from raising Purchase Orders for low-stock items and converting them into Purchase Invoices to handling purchase returns and tracking supplier ledger statements.",
        "Accounting and tax workflows were centralized for complete financial clarity, automating expense categorization, payment reconciliation, customer account statements, and compliant VAT summary reporting.",
      ],
    },
    modulesTitle: "Five operational systems. One connected platform.",
    modules: [
      {
        title: "Point of Sale (POS) & Bilingual Invoicing",
        desc: "Counter billing engineered for speed, pricing accuracy, and shift accountability.",
        items: [
          "Instant multi-field search (Item Code, Part Number, Vehicle Number, Tool Number, Barcode)",
          "Built-in pricing guardrails and historical sales price lookup",
          "Multi-mode payment processing (Cash, Card, and Split payments)",
          "Shift cash drawer tracking and daily reconciliation",
          "Bilingual (English/Arabic) tax invoice printing",
        ],
      },
      {
        title: "Spare Parts Inventory & Catalog Management",
        desc: "High-volume SKU visibility across warehouses and vehicle applications.",
        items: [
          "Centralized catalog supporting thousands of auto spare parts",
          "Automotive-specific attributes (Part Number, Vehicle Number, Tool Number)",
          "Real-time stock quantity and valuation tracking",
          "Streamlined stock adjustments and item detail views",
          "Replenishment visibility for fast-moving parts",
        ],
      },
      {
        title: "Purchasing & Vendor Procurement",
        desc: "Buying workflows connected directly to stock levels and supplier accounts.",
        items: [
          "Purchase Order (PO) creation and seamless conversion to Purchase Bills",
          "Direct Purchase Bills with automatic stock and valuation updates",
          "Purchase Returns and invoice revision workflows",
          "Supplier management and payable balance tracking",
          "Printable Purchase Orders, Bills, and Supplier Account Statements",
        ],
      },
      {
        title: "Accounting, Expenses & VAT Compliance",
        desc: "Financial operations centralized for stronger visibility and tax readiness.",
        items: [
          "Automated Input & Output VAT tracking",
          "Compliant VAT Summary reporting",
          "Daily financial summaries across sales, expenses, and profitability",
          "Categorized business expense tracking",
          "Real-time Accounts Payable and Receivable reconciliation",
        ],
      },
      {
        title: "Quotations, Deliveries & Customer Accounts",
        desc: "End-to-end customer lifecycle management from quote to final settlement.",
        items: [
          "Customer Quotation creation, printing, and conversion to sales",
          "Delivery Note tracking and printable dispatch documentation",
          "Customer account management and payment collection workflows",
          "Detailed Customer Account Statements with running balances",
          "Complete sales history lookup and invoice re-printing",
        ],
      },
    ],
    outcomes: {
      title: "An operational system built for speed and scale",
      paragraphs: [
        "The unified ERP and POS implementation enabled AL Hawy to move from fragmented manual processes to a single connected ecosystem where counter sales, spare parts inventory, purchasing, accounting, and tax reporting operate in real time.",
        "Counter staff gained instant part lookup and streamlined billing, purchasing aligned directly with stock demand, and management gained real-time visibility into daily performance, customer and supplier balances, and VAT obligations.",
        "The result is a fast, reliable digital foundation built to support AL Hawy's continued growth in the automotive spare parts industry.",
      ],
    },
    stats: [
      { value: "5", label: "Connected Systems" },
      { value: "1", label: "Unified ERP & POS Platform" },
      { value: "100%", label: "Centralized Workflows" },
      { value: "Real-time", label: "Stock & Financial Visibility" },
    ],
    deliveredTitle: "Delivered at scale",
    delivered: [
      "High-speed bilingual POS frontend integrated with ERPNext",
      "Multi-field spare parts search (Part, Vehicle, and Tool numbers)",
      "Purchase Order to Purchase Bill conversion and return workflows",
      "Automated VAT Summary & Daily Financial reporting",
      "Bilingual (English/Arabic) invoice, quotation, and delivery note printing",
      "Real-time stock and inventory valuation visibility",
      "Customer and Supplier account statements with payment tracking",
      "Shift management with opening and closing reconciliation",
      "Built-in pricing guardrails and sales history lookup",
      "Unified ERP ecosystem for auto spare parts retail and wholesale",
    ],
    implementedTitle: "What we implemented",
    implemented: [
      "Custom web POS interface integrated with ERPNext",
      "Multi-field spare parts catalog & custom automotive fields",
      "Complete Purchase Order, Purchase Bill, and Return workflows",
      "Automated VAT calculation and summary reporting",
      "Bilingual (English/Arabic) print layouts for invoices and documents",
      "Customer & Supplier ledger statements and payment tracking",
      "Daily sales, expense, and profitability reporting",
      "Shift reconciliation and role-based access controls",
      "Real-time inventory tracking across thousands of SKUs",
      "Scalable architecture built for continuous operational reliability",
    ],
    techStack: ["ERPNext", "Frappe Framework", "React", "TypeScript", "Python", "REST APIs", "MariaDB", "Workflow Automation"],
  },
};
