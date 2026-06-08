const today = '2026-05-30';

export const crmEntitySchemas = {
  Contact: {
    description: 'People connected to companies, deals, support requests, and relationship history.',
    requiredFields: ['id', 'name', 'email', 'phone', 'role', 'companyId', 'status'],
    flexibleFields: ['tags', 'customFields', 'metadata'],
  },
  Company: {
    description: 'Organizations, accounts, households, locations, vendors, partners, or community groups.',
    requiredFields: ['id', 'name', 'industry', 'size', 'website', 'ownerId', 'lifecycleStage'],
    flexibleFields: ['tags', 'customFields', 'metadata'],
  },
  Deal: {
    description: 'Revenue, grants, renewals, projects, contracts, applications, or any tracked opportunity.',
    requiredFields: ['id', 'title', 'companyId', 'value', 'stage', 'closeDate', 'probability'],
    flexibleFields: ['tags', 'customFields', 'metadata'],
  },
  Activity: {
    description: 'Calls, meetings, emails, site visits, demos, service reviews, and internal handoffs.',
    requiredFields: ['id', 'type', 'date', 'ownerId', 'related'],
    flexibleFields: ['tags', 'customFields', 'metadata'],
  },
  Task: {
    description: 'Follow-up work for teams, including sales next steps, service work, onboarding, and admin.',
    requiredFields: ['id', 'title', 'dueDate', 'priority', 'status', 'assigneeId'],
    flexibleFields: ['tags', 'customFields', 'metadata'],
  },
  Ticket: {
    description: 'Support, service, operations, facilities, or intake issues that require resolution.',
    requiredFields: ['id', 'subject', 'requesterId', 'status', 'priority', 'category'],
    flexibleFields: ['tags', 'customFields', 'metadata'],
  },
  Material: {
    description: 'SAP-style materials, inventory items, parts, finished goods, and service SKUs.',
    requiredFields: ['id', 'sku', 'description', 'plant', 'storageLocation', 'availableQty'],
    flexibleFields: ['mrpType', 'reorderPoint', 'safetyStock', 'batchManaged', 'metadata'],
  },
  PurchaseOrder: {
    description: 'Procurement requests, vendor purchase orders, receiving status, and expected inbound dates.',
    requiredFields: ['id', 'vendor', 'materialId', 'orderedQty', 'receivedQty', 'status'],
    flexibleFields: ['incoterms', 'buyerId', 'expectedReceiptDate', 'metadata'],
  },
  Delivery: {
    description: 'Outbound logistics documents for picking, packing, shipping, and customer delivery tracking.',
    requiredFields: ['id', 'salesOrderId', 'shipToCompanyId', 'status', 'carrier', 'plannedShipDate'],
    flexibleFields: ['route', 'trackingNumber', 'handlingUnitCount', 'metadata'],
  },
};

export const lifecycleStages = ['Lead', 'Prospect', 'Evaluation', 'Customer', 'Partner', 'Dormant'];
export const pipelineStageLabels = ['New', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'];
export const dealStages = pipelineStageLabels;
export const taskStatuses = ['Not started', 'In progress', 'Blocked', 'Complete'];
export const ticketStatuses = ['New', 'Open', 'Pending', 'Resolved'];

export const sapLogisticsModules = [
  { code: 'MM', name: 'Materials Management', focus: 'Purchase orders, stock levels, vendor receiving, and reorder checks' },
  { code: 'SD', name: 'Sales and Distribution', focus: 'Sales order promising, delivery creation, picking, packing, and shipment status' },
  { code: 'WM', name: 'Warehouse Management', focus: 'Bins, handling units, wave picks, shortages, and cycle-count tasks' },
  { code: 'PP/MRP', name: 'Planning', focus: 'Material requirements planning, safety stock, replenishment proposals, and demand signals' },
];


export const pipelineBoardSettings = {
  title: 'Universal workflow pipeline',
  description: 'Rename these labels or swap the workflow type to model sales, onboarding, recruiting, implementation, or service operations.',
  workflowTypes: ['Sales', 'Onboarding', 'Recruiting', 'Implementation', 'Service'],
  activeWorkflowType: 'Sales',
  stages: pipelineStageLabels.map((label) => ({
    id: label.toLowerCase().replace(/\s+/g, '-'),
    label,
  })),
};

export const industryProfiles = [
  {
    id: 'software',
    label: 'Software / SaaS',
    sampleCustomFields: ['subscriptionTier', 'productUsageScore', 'renewalDate'],
    sampleTags: ['product-led', 'renewal', 'implementation'],
  },
  {
    id: 'nonprofit',
    label: 'Nonprofit / Community',
    sampleCustomFields: ['programArea', 'donorSegment', 'grantCycle'],
    sampleTags: ['grant', 'volunteer', 'impact-report'],
  },
  {
    id: 'healthcare',
    label: 'Healthcare / Wellness',
    sampleCustomFields: ['referralSource', 'complianceLevel', 'serviceLine'],
    sampleTags: ['care-team', 'privacy-review', 'referral'],
  },
  {
    id: 'manufacturing',
    label: 'Manufacturing / Distribution',
    sampleCustomFields: ['plantRegion', 'equipmentType', 'contractTerm'],
    sampleTags: ['supply-chain', 'maintenance', 'procurement'],
  },
  {
    id: 'agency',
    label: 'Agency / Professional Services',
    sampleCustomFields: ['retainerType', 'projectScope', 'billableRate'],
    sampleTags: ['creative', 'strategy', 'client-services'],
  },
  {
    id: 'education',
    label: 'Education / Training',
    sampleCustomFields: ['campus', 'cohort', 'enrollmentTerm'],
    sampleTags: ['student-success', 'curriculum', 'admissions'],
  },
];

export const serviceCatalog = [
  {
    id: 'service-customer-success',
    name: 'Customer success programs',
    category: 'Retention',
    ownerId: 'usr-jordan-lee',
    status: 'Active',
    monthlyRevenue: 28600,
    adoption: 0.82,
    growthPotential: 'Expand health scoring, renewal playbooks, and executive review templates.',
    connectedRecords: ['Contacts', 'Companies', 'Deals', 'Tickets', 'Activities'],
  },
  {
    id: 'service-implementation',
    name: 'Implementation delivery',
    category: 'Projects',
    ownerId: 'usr-riley-patel',
    status: 'Scaling',
    monthlyRevenue: 41200,
    adoption: 0.68,
    growthPotential: 'Add milestone billing, resource capacity, project templates, and handoff automation.',
    connectedRecords: ['Deals', 'Projects', 'Tasks', 'Documents', 'Logistics'],
  },
  {
    id: 'service-managed-support',
    name: 'Managed support desk',
    category: 'Service',
    ownerId: 'usr-morgan-chen',
    status: 'Active',
    monthlyRevenue: 19400,
    adoption: 0.74,
    growthPotential: 'Introduce SLAs, knowledge recommendations, customer portal access, and AI triage.',
    connectedRecords: ['Tickets', 'Knowledge', 'Tasks', 'Contacts'],
  },
  {
    id: 'service-growth-ops',
    name: 'Growth operations',
    category: 'Marketing',
    ownerId: 'usr-avery-kim',
    status: 'Pilot',
    monthlyRevenue: 12500,
    adoption: 0.51,
    growthPotential: 'Connect campaign attribution, lead scoring, nurture automation, and conversion reports.',
    connectedRecords: ['Marketing', 'Contacts', 'Deals', 'Reports'],
  },
];

export const automationPlaybooks = [
  { id: 'auto-renewal-risk', name: 'Renewal risk escalation', trigger: 'Health score drops below 70', action: 'Create task, notify owner, and open account review', status: 'Live', runsThisMonth: 42, savedHours: 18 },
  { id: 'auto-new-lead', name: 'New lead qualification', trigger: 'Inbound form submitted', action: 'Score lead, assign owner, and schedule first outreach', status: 'Draft', runsThisMonth: 0, savedHours: 0 },
  { id: 'auto-ticket-sla', name: 'Ticket SLA protection', trigger: 'First response due within 60 minutes', action: 'Escalate ticket and recommend knowledge article', status: 'Live', runsThisMonth: 31, savedHours: 11 },
  { id: 'auto-project-kickoff', name: 'Won deal kickoff', trigger: 'Deal moves to Won', action: 'Create project, folder, kickoff tasks, and billing draft', status: 'Live', runsThisMonth: 9, savedHours: 14 },
];

export const marketingCampaigns = [
  { id: 'camp-webinar', name: 'Spring automation webinar', channel: 'Webinar', audience: 'Operations leaders', status: 'Running', leads: 184, influencedPipeline: 88200, conversionRate: 0.14 },
  { id: 'camp-partners', name: 'Distribution partner program', channel: 'Partner', audience: 'Manufacturing accounts', status: 'Running', leads: 96, influencedPipeline: 99000, conversionRate: 0.19 },
  { id: 'camp-renewals', name: 'Customer renewal education', channel: 'Email', audience: 'Existing customers', status: 'Planned', leads: 58, influencedPipeline: 31400, conversionRate: 0.22 },
];

export const billingRecords = [
  { id: 'inv-10045', companyId: 'cmp-acme', serviceId: 'service-implementation', amount: 18500, status: 'Draft', dueDate: '2026-06-15', billingType: 'Milestone' },
  { id: 'inv-10046', companyId: 'cmp-global-services', serviceId: 'service-customer-success', amount: 7200, status: 'Sent', dueDate: '2026-06-05', billingType: 'Subscription' },
  { id: 'inv-10047', companyId: 'cmp-northstar', serviceId: 'service-managed-support', amount: 9400, status: 'Paid', dueDate: '2026-05-28', billingType: 'Retainer' },
];

export const documentVault = [
  { id: 'doc-mutual-plan', title: 'Mutual action plan', type: 'Proposal', companyId: 'cmp-northstar', ownerId: 'usr-jordan-lee', status: 'Needs approval', updatedAt: '2026-05-28' },
  { id: 'doc-service-sla', title: 'Managed support SLA', type: 'Contract', companyId: 'cmp-global-services', ownerId: 'usr-morgan-chen', status: 'Signed', updatedAt: '2026-05-22' },
  { id: 'doc-kickoff', title: 'Implementation kickoff checklist', type: 'Template', companyId: 'cmp-acme', ownerId: 'usr-riley-patel', status: 'Published', updatedAt: '2026-05-29' },
];

export const projectPortfolio = [
  { id: 'proj-acme-rollout', name: 'Acme enterprise rollout', companyId: 'cmp-acme', ownerId: 'usr-riley-patel', status: 'In progress', progress: 0.46, budget: 42000, dueDate: '2026-07-18' },
  { id: 'proj-northstar-kickoff', name: 'Northstar implementation kickoff', companyId: 'cmp-northstar', ownerId: 'usr-jordan-lee', status: 'At risk', progress: 0.32, budget: 30500, dueDate: '2026-06-07' },
  { id: 'proj-global-analytics', name: 'Global Services analytics rollout', companyId: 'cmp-global-services', ownerId: 'usr-morgan-chen', status: 'Planning', progress: 0.18, budget: 18200, dueDate: '2026-06-21' },
];

export const knowledgeBase = [
  { id: 'kb-role-mapping', title: 'Fix access role mapping', category: 'Access / Permissions', status: 'Published', views: 428, helpfulRate: 0.91 },
  { id: 'kb-onboarding-docs', title: 'Required onboarding documents', category: 'Onboarding', status: 'Published', views: 216, helpfulRate: 0.87 },
  { id: 'kb-delivery-blocks', title: 'Resolve delivery and credit blocks', category: 'Logistics', status: 'Draft', views: 74, helpfulRate: 0.78 },
];

export const integrations = [
  { id: 'int-email', name: 'Email and calendar sync', provider: 'Microsoft 365 / Google Workspace', status: 'Connected', health: 'Healthy', nextStep: 'Enable meeting transcript capture' },
  { id: 'int-erp', name: 'ERP and inventory bridge', provider: 'SAP-style logistics API', status: 'Pilot', health: 'Review', nextStep: 'Map sales orders to delivery creation' },
  { id: 'int-accounting', name: 'Accounting export', provider: 'QuickBooks / Xero', status: 'Ready', health: 'Healthy', nextStep: 'Turn invoices into export batches' },
  { id: 'int-analytics', name: 'Warehouse reporting', provider: 'Power BI / Looker Studio', status: 'Planned', health: 'Pending', nextStep: 'Publish account health dataset' },
];

export const growthRoadmap = [
  { quarter: 'Q2 2026', focus: 'Service expansion', outcome: 'Launch service catalog, project delivery, and billing-ready records.' },
  { quarter: 'Q3 2026', focus: 'Automation layer', outcome: 'Connect playbooks to lead intake, renewal risk, SLA protection, and won-deal kickoff.' },
  { quarter: 'Q4 2026', focus: 'Customer portal', outcome: 'Expose tickets, documents, knowledge articles, invoices, and project milestones.' },
  { quarter: 'Q1 2027', focus: 'Intelligence', outcome: 'Add forecasting, churn signals, next-best action, and operational capacity insights.' },
];

export const databaseRules = [
  { id: 'rule-required-owner', area: 'Deals', rule: 'Every active deal requires an owner, company, close date, value, probability, and next task.', severity: 'High', status: 'Enforced' },
  { id: 'rule-finance-approval', area: 'Finance', rule: 'Deals above $50,000 require finance approval before moving to Proposal or Won.', severity: 'Critical', status: 'Enforced' },
  { id: 'rule-soc-data', area: 'SOC 2', rule: 'Customer records with contracts, invoices, or tickets must keep audit metadata and access role history.', severity: 'Critical', status: 'Monitored' },
  { id: 'rule-delivery-link', area: 'Logistics', rule: 'Delivery orders must link to a sales order, customer account, ship date, carrier, and status.', severity: 'High', status: 'Enforced' },
  { id: 'rule-billing-link', area: 'Billing', rule: 'Invoices must link to a company, service, due date, amount, and approval status.', severity: 'High', status: 'Enforced' },
];

export const socControls = [
  { id: 'CC6.1', domain: 'Logical access', control: 'Role-based access controls are enforced for export, finance, delivery, and administration actions.', ownerId: 'usr-morgan-chen', status: 'Operating', evidence: 'Permission matrix and audit events' },
  { id: 'CC7.2', domain: 'Monitoring', control: 'Operational exceptions are logged and reviewed for delivery, billing, support, and automation workflows.', ownerId: 'usr-riley-patel', status: 'Operating', evidence: 'Monitoring signal queue' },
  { id: 'CC8.1', domain: 'Change management', control: 'Configuration changes, service enablement, and integration changes are tracked in an audit trail.', ownerId: 'usr-avery-kim', status: 'Ready for review', evidence: 'Settings and integration audit entries' },
  { id: 'A1.2', domain: 'Availability', control: 'Service, project, ticket, and delivery commitments are reviewed against SLA and capacity signals.', ownerId: 'usr-jordan-lee', status: 'Operating', evidence: 'SLA and project status reports' },
];

export const monitoringSignals = [
  { id: 'mon-renewal-risk', source: 'Customer success', signal: 'Acme Corp renewal health dropped below threshold', severity: 'Medium', status: 'Open', relatedRecord: 'deal-acme-expansion' },
  { id: 'mon-delivery-block', source: 'Logistics', signal: 'Delivery dlv-80004514 blocked before pick due to credit review', severity: 'High', status: 'Investigating', relatedRecord: 'dlv-80004514' },
  { id: 'mon-sla-risk', source: 'Support', signal: 'Ticket tkt-access-question approaching first-response SLA', severity: 'High', status: 'Open', relatedRecord: 'tkt-access-question' },
  { id: 'mon-finance-gap', source: 'Finance', signal: 'Northstar proposal has implementation work but no final invoice schedule', severity: 'Medium', status: 'Open', relatedRecord: 'deal-northstar-proposal' },
];

export const auditTrail = [
  { id: 'audit-1001', actor: 'Avery Kim', action: 'Exported executive report', area: 'Reports', result: 'Allowed', at: '2026-05-30T09:15:00Z' },
  { id: 'audit-1002', actor: 'Riley Patel', action: 'Created delivery order dlv-80004501', area: 'Logistics', result: 'Allowed', at: '2026-05-30T10:05:00Z' },
  { id: 'audit-1003', actor: 'Morgan Chen', action: 'Reviewed access ticket SLA', area: 'Support', result: 'Allowed', at: '2026-05-30T11:20:00Z' },
  { id: 'audit-1004', actor: 'Jordan Lee', action: 'Updated Northstar service agreement stage', area: 'Deals', result: 'Allowed', at: '2026-05-30T12:10:00Z' },
];

export const financeLedger = [
  { id: 'fin-9001', dealId: 'deal-acme-expansion', companyId: 'cmp-acme', type: 'Forecast', amount: 42000, status: 'Committed forecast', recognitionDate: '2026-07-18' },
  { id: 'fin-9002', dealId: 'deal-northstar-proposal', companyId: 'cmp-northstar', type: 'Proposal', amount: 68500, status: 'Pending approval', recognitionDate: '2026-08-05' },
  { id: 'fin-9003', dealId: 'deal-global-services-renewal', companyId: 'cmp-global-services', type: 'Renewal', amount: 18200, status: 'Negotiating', recognitionDate: '2026-06-21' },
];

export const dealServiceMap = [
  { dealId: 'deal-acme-expansion', serviceId: 'service-implementation', status: 'Scoped', margin: 0.34, approval: 'Operations approved' },
  { dealId: 'deal-acme-expansion', serviceId: 'service-customer-success', status: 'Recommended', margin: 0.42, approval: 'Pending finance' },
  { dealId: 'deal-northstar-proposal', serviceId: 'service-implementation', status: 'Attached', margin: 0.29, approval: 'Finance review' },
  { dealId: 'deal-global-services-renewal', serviceId: 'service-customer-success', status: 'Attached', margin: 0.48, approval: 'Approved' },
];

export const hrmsEmployees = [
  { id: 'emp-1001', name: 'Priya Shah', role: 'Warehouse Supervisor', department: 'Logistics', plant: 'plt-1000', status: 'Active', managerId: 'usr-riley-patel', utilization: 0.82 },
  { id: 'emp-1002', name: 'Owen Brooks', role: 'Inventory Planner', department: 'Materials Management', plant: 'plt-1000', status: 'Active', managerId: 'usr-riley-patel', utilization: 0.74 },
  { id: 'emp-1003', name: 'Lena Ortiz', role: 'Shipping Coordinator', department: 'Sales and Distribution', plant: 'plt-2000', status: 'Active', managerId: 'usr-jordan-lee', utilization: 0.68 },
  { id: 'emp-1004', name: 'Marcus Reed', role: 'HR Operations Partner', department: 'HRMS', plant: 'Remote', status: 'Active', managerId: 'usr-morgan-chen', utilization: 0.57 },
];

export const hrmsShiftPlans = [
  { id: 'shift-001', employeeId: 'emp-1001', plant: 'plt-1000', workCenter: 'Outbound staging', date: '2026-06-01', shift: 'Morning', assignedDocument: 'dlv-80004501', status: 'Confirmed' },
  { id: 'shift-002', employeeId: 'emp-1002', plant: 'plt-1000', workCenter: 'MRP review', date: '2026-06-01', shift: 'Morning', assignedDocument: 'po-45000981', status: 'Confirmed' },
  { id: 'shift-003', employeeId: 'emp-1003', plant: 'plt-2000', workCenter: 'Picking', date: '2026-06-02', shift: 'Afternoon', assignedDocument: 'dlv-80004514', status: 'Needs cover' },
];

export const hrmsCertifications = [
  { id: 'cert-forklift', employeeId: 'emp-1001', name: 'Forklift operation', expiresAt: '2026-09-30', status: 'Valid', requiredFor: 'Warehouse Management' },
  { id: 'cert-hazmat', employeeId: 'emp-1003', name: 'Hazardous goods handling', expiresAt: '2026-06-18', status: 'Renewal due', requiredFor: 'Outbound delivery' },
  { id: 'cert-sap-mm', employeeId: 'emp-1002', name: 'SAP MM inventory posting', expiresAt: '2027-01-15', status: 'Valid', requiredFor: 'Goods receipt' },
];

export const hrmsLeaveRequests = [
  { id: 'leave-2041', employeeId: 'emp-1003', dateFrom: '2026-06-02', dateTo: '2026-06-03', status: 'Pending coverage', impact: 'Outbound delivery dlv-80004514 needs backup picker' },
  { id: 'leave-2042', employeeId: 'emp-1004', dateFrom: '2026-06-07', dateTo: '2026-06-07', status: 'Approved', impact: 'No logistics impact' },
];

export const sapRoleAssignments = [
  { id: 'sap-role-mm', employeeId: 'emp-1002', role: 'SAP_MM_GOODS_RECEIPT', module: 'MM', status: 'Active', risk: 'Low' },
  { id: 'sap-role-sd', employeeId: 'emp-1003', role: 'SAP_SD_DELIVERY_CREATE', module: 'SD', status: 'Active', risk: 'Medium' },
  { id: 'sap-role-wm', employeeId: 'emp-1001', role: 'SAP_WM_PICK_CONFIRM', module: 'WM', status: 'Active', risk: 'Low' },
  { id: 'sap-role-hr', employeeId: 'emp-1004', role: 'HRMS_WORKFORCE_ADMIN', module: 'HRMS', status: 'Active', risk: 'High' },
];

export const laborCapacity = [
  { plant: 'plt-1000', workCenter: 'Outbound staging', requiredHours: 38, scheduledHours: 44, status: 'Covered' },
  { plant: 'plt-1000', workCenter: 'MRP review', requiredHours: 18, scheduledHours: 20, status: 'Covered' },
  { plant: 'plt-2000', workCenter: 'Picking', requiredHours: 32, scheduledHours: 24, status: 'Shortage' },
];

export const mockCrmData = {
  generatedAt: today,
  metadata: {
    workspaceName: 'Universal CRM Demo',
    locale: 'en-US',
    currency: 'USD',
    adaptableFor: industryProfiles.map((profile) => profile.label),
  },
  users: [
    { id: 'usr-avery-kim', name: 'Avery Kim', role: 'Account Executive' },
    { id: 'usr-jordan-lee', name: 'Jordan Lee', role: 'Customer Success Lead' },
    { id: 'usr-morgan-chen', name: 'Morgan Chen', role: 'Support Manager' },
    { id: 'usr-riley-patel', name: 'Riley Patel', role: 'Operations Coordinator' },
  ],
  companies: [
    {
      id: 'cmp-acme',
      name: 'Acme Corp',
      industry: 'Software / SaaS',
      size: '201-500 employees',
      website: 'https://example.com/acme',
      ownerId: 'usr-avery-kim',
      lifecycleStage: 'Evaluation',
      tags: ['product-led', 'implementation', 'high-fit'],
      customFields: {
        subscriptionTier: 'Enterprise',
        productUsageScore: 82,
        renewalDate: '2026-10-15',
      },
      metadata: {
        source: 'webinar',
        region: 'North America',
        lastUpdated: '2026-05-28',
      },
    },
    {
      id: 'cmp-northstar',
      name: 'Northstar Ltd',
      industry: 'Manufacturing / Distribution',
      size: '51-200 employees',
      website: 'https://example.com/northstar',
      ownerId: 'usr-jordan-lee',
      lifecycleStage: 'Prospect',
      tags: ['procurement', 'supply-chain', 'site-visit'],
      customFields: {
        plantRegion: 'Midwest',
        equipmentType: 'Packaging line',
        contractTerm: '24 months',
      },
      metadata: {
        source: 'partner referral',
        region: 'United States',
        lastUpdated: '2026-05-27',
      },
    },
    {
      id: 'cmp-global-services',
      name: 'Global Services',
      industry: 'Agency / Professional Services',
      size: '11-50 employees',
      website: 'https://example.com/global-services',
      ownerId: 'usr-morgan-chen',
      lifecycleStage: 'Customer',
      tags: ['client-services', 'retainer', 'expansion'],
      customFields: {
        retainerType: 'Monthly strategy',
        projectScope: 'CRM rollout and reporting',
        billableRate: 185,
      },
      metadata: {
        source: 'existing network',
        region: 'EMEA',
        lastUpdated: '2026-05-29',
      },
    },
  ],
  contacts: [
    {
      id: 'con-maya-roberts',
      name: 'Maya Roberts',
      email: 'maya.roberts@example.com',
      phone: '+1 (555) 010-0142',
      role: 'VP Operations',
      companyId: 'cmp-acme',
      status: 'Decision maker',
      tags: ['executive-sponsor', 'renewal'],
      notes: 'Interested in reducing manual customer handoffs before renewal planning.',
      customFields: {
        preferredChannel: 'email',
        buyingCommitteeRole: 'Approver',
      },
      metadata: {
        source: 'webinar attendee',
        lastContactedAt: '2026-05-24',
      },
    },
    {
      id: 'con-elena-garcia',
      name: 'Elena Garcia',
      email: 'elena.garcia@example.com',
      phone: '+1 (555) 010-0188',
      role: 'Plant Manager',
      companyId: 'cmp-northstar',
      status: 'Evaluator',
      tags: ['site-visit', 'procurement'],
      notes: 'Needs a proposal that includes implementation milestones and safety review dates.',
      customFields: {
        preferredChannel: 'phone',
        buyingCommitteeRole: 'Technical evaluator',
      },
      metadata: {
        source: 'partner introduction',
        lastContactedAt: '2026-05-25',
      },
    },
    {
      id: 'con-sam-wilson',
      name: 'Sam Wilson',
      email: 'sam.wilson@example.com',
      phone: '+1 (555) 010-0121',
      role: 'Client Services Director',
      companyId: 'cmp-global-services',
      status: 'Active customer',
      tags: ['retainer', 'reporting'],
      notes: 'Requests a monthly dashboard review with account health trends.',
      customFields: {
        preferredChannel: 'video call',
        buyingCommitteeRole: 'Champion',
      },
      metadata: {
        source: 'existing customer',
        lastContactedAt: '2026-05-29',
      },
    },
  ],
  deals: [
    {
      id: 'deal-acme-expansion',
      title: 'Acme Corp enterprise rollout',
      companyId: 'cmp-acme',
      value: 42000,
      stage: 'Qualified',
      closeDate: '2026-07-18',
      ownerId: 'usr-avery-kim',
      probability: 0.58,
      tags: ['expansion', 'implementation'],
      customFields: {
        forecastCategory: 'Best case',
        implementationOwner: 'usr-riley-patel',
      },
      metadata: {
        sourceCampaign: 'Spring automation webinar',
        updatedBy: 'usr-avery-kim',
      },
    },
    {
      id: 'deal-northstar-proposal',
      title: 'Northstar service agreement',
      companyId: 'cmp-northstar',
      value: 68500,
      stage: 'Proposal',
      closeDate: '2026-08-05',
      ownerId: 'usr-jordan-lee',
      probability: 0.46,
      tags: ['proposal', 'procurement'],
      customFields: {
        forecastCategory: 'Pipeline',
        implementationOwner: 'usr-jordan-lee',
      },
      metadata: {
        sourceCampaign: 'Distribution partner program',
        updatedBy: 'usr-jordan-lee',
      },
    },
    {
      id: 'deal-global-services-renewal',
      title: 'Global Services renewal and analytics',
      companyId: 'cmp-global-services',
      value: 18200,
      stage: 'Negotiation',
      closeDate: '2026-06-21',
      ownerId: 'usr-morgan-chen',
      probability: 0.74,
      tags: ['renewal', 'analytics'],
      customFields: {
        forecastCategory: 'Commit',
        implementationOwner: 'usr-morgan-chen',
      },
      metadata: {
        sourceCampaign: 'Customer success review',
        updatedBy: 'usr-morgan-chen',
      },
    },
    {
      id: 'deal-community-intake',
      title: 'Community program intake cohort',
      companyId: 'cmp-acme',
      value: 12400,
      stage: 'New',
      closeDate: '2026-06-14',
      ownerId: 'usr-riley-patel',
      probability: 0.24,
      tags: ['onboarding', 'intake'],
      customFields: {
        workflowType: 'Onboarding',
        priority: 'High',
      },
      metadata: {
        sourceCampaign: 'Partner referral',
        updatedBy: 'usr-riley-patel',
      },
    },
    {
      id: 'deal-implementation-kickoff',
      title: 'Implementation kickoff package',
      companyId: 'cmp-northstar',
      value: 30500,
      stage: 'Won',
      closeDate: '2026-06-07',
      ownerId: 'usr-jordan-lee',
      probability: 0.92,
      tags: ['implementation', 'kickoff'],
      customFields: {
        workflowType: 'Implementation',
        priority: 'Medium',
      },
      metadata: {
        sourceCampaign: 'Expansion planning',
        updatedBy: 'usr-jordan-lee',
      },
    },
    {
      id: 'deal-support-escalation',
      title: 'Service escalation recovery plan',
      companyId: 'cmp-global-services',
      value: 0,
      stage: 'Lost',
      closeDate: '2026-06-03',
      ownerId: 'usr-morgan-chen',
      probability: 0.12,
      tags: ['service', 'priority'],
      customFields: {
        workflowType: 'Service',
        priority: 'Urgent',
      },
      metadata: {
        sourceCampaign: 'Support queue',
        updatedBy: 'usr-morgan-chen',
      },
    },
  ],
  activities: [
    {
      id: 'act-acme-discovery',
      type: 'Discovery call',
      date: '2026-05-30T15:30:00Z',
      ownerId: 'usr-avery-kim',
      related: { contactId: 'con-maya-roberts', companyId: 'cmp-acme', dealId: 'deal-acme-expansion' },
      tags: ['call', 'qualification'],
      customFields: { channel: 'video', meetingOutcome: 'Next-step scheduled' },
      metadata: { createdFrom: 'calendar sync' },
    },
    {
      id: 'act-northstar-review',
      type: 'Service review',
      date: '2026-05-31T18:00:00Z',
      ownerId: 'usr-jordan-lee',
      related: { contactId: 'con-elena-garcia', companyId: 'cmp-northstar', dealId: 'deal-northstar-proposal' },
      tags: ['meeting', 'proposal'],
      customFields: { channel: 'onsite', meetingOutcome: 'Pending' },
      metadata: { createdFrom: 'manual entry' },
    },
  ],
  tasks: [
    {
      id: 'tsk-acme-update',
      title: 'Review Acme Corp account update',
      dueDate: '2026-05-30',
      priority: 'High',
      status: 'In progress',
      assigneeId: 'usr-avery-kim',
      related: { companyId: 'cmp-acme', dealId: 'deal-acme-expansion' },
      tags: ['account-plan', 'same-day'],
      customFields: { effortEstimateHours: 1, department: 'Sales' },
      metadata: { createdByAutomation: true },
    },
    {
      id: 'tsk-northstar-summary',
      title: 'Prepare Northstar Ltd proposal summary',
      dueDate: '2026-06-01',
      priority: 'Medium',
      status: 'Not started',
      assigneeId: 'usr-jordan-lee',
      related: { companyId: 'cmp-northstar', dealId: 'deal-northstar-proposal' },
      tags: ['proposal', 'finance-review'],
      customFields: { effortEstimateHours: 2, department: 'Solutions' },
      metadata: { createdByAutomation: false },
    },
  ],

  logistics: {
    plants: [
      { id: 'plt-1000', name: 'Chicago Distribution Center', region: 'Midwest', capacityUtilization: 0.78 },
      { id: 'plt-2000', name: 'Dallas Assembly Hub', region: 'South', capacityUtilization: 0.64 },
    ],
    materials: [
      {
        id: 'mat-sensor-kit',
        sku: 'MAT-100248',
        description: 'Industrial sensor starter kit',
        plant: 'plt-1000',
        storageLocation: 'A1-04',
        availableQty: 184,
        reservedQty: 92,
        reorderPoint: 120,
        safetyStock: 80,
        mrpType: 'PD',
        batchManaged: true,
        unitCost: 148,
      },
      {
        id: 'mat-control-panel',
        sku: 'MAT-200771',
        description: 'Control panel enclosure',
        plant: 'plt-2000',
        storageLocation: 'B3-19',
        availableQty: 46,
        reservedQty: 38,
        reorderPoint: 60,
        safetyStock: 30,
        mrpType: 'VB',
        batchManaged: false,
        unitCost: 420,
      },
      {
        id: 'mat-service-bundle',
        sku: 'SRV-440012',
        description: 'Installation service bundle',
        plant: 'plt-1000',
        storageLocation: 'SERV',
        availableQty: 24,
        reservedQty: 18,
        reorderPoint: 12,
        safetyStock: 8,
        mrpType: 'ND',
        batchManaged: false,
        unitCost: 950,
      },
    ],
    salesOrders: [
      {
        id: 'so-50000124',
        companyId: 'cmp-northstar',
        requestedDeliveryDate: '2026-06-04',
        status: 'ATP confirmed',
        items: [
          { materialId: 'mat-sensor-kit', quantity: 60, confirmedQty: 60 },
          { materialId: 'mat-control-panel', quantity: 24, confirmedQty: 18 },
        ],
      },
      {
        id: 'so-50000131',
        companyId: 'cmp-acme',
        requestedDeliveryDate: '2026-06-12',
        status: 'Delivery block: credit review',
        items: [
          { materialId: 'mat-service-bundle', quantity: 6, confirmedQty: 6 },
        ],
      },
    ],
    purchaseOrders: [
      {
        id: 'po-45000981',
        vendor: 'Midwest Components',
        materialId: 'mat-control-panel',
        orderedQty: 100,
        receivedQty: 40,
        status: 'Partial receipt',
        expectedReceiptDate: '2026-06-02',
        buyerId: 'usr-riley-patel',
        incoterms: 'FOB',
      },
      {
        id: 'po-45000988',
        vendor: 'InstallPro Services',
        materialId: 'mat-service-bundle',
        orderedQty: 20,
        receivedQty: 0,
        status: 'Released to vendor',
        expectedReceiptDate: '2026-06-08',
        buyerId: 'usr-jordan-lee',
        incoterms: 'DAP',
      },
    ],
    deliveries: [
      {
        id: 'dlv-80004501',
        salesOrderId: 'so-50000124',
        shipToCompanyId: 'cmp-northstar',
        status: 'Picking in progress',
        carrier: 'Example Freight',
        route: 'MW-03',
        plannedShipDate: '2026-06-01',
        trackingNumber: null,
        handlingUnitCount: 5,
      },
      {
        id: 'dlv-80004514',
        salesOrderId: 'so-50000131',
        shipToCompanyId: 'cmp-acme',
        status: 'Blocked before pick',
        carrier: 'Customer pickup',
        route: 'CPU',
        plannedShipDate: '2026-06-10',
        trackingNumber: null,
        handlingUnitCount: 0,
      },
    ],
  },
  tickets: [
    {
      id: 'tkt-access-question',
      subject: 'Resolve service access question',
      requesterId: 'con-sam-wilson',
      status: 'Pending',
      priority: 'High',
      category: 'Access / Permissions',
      related: { companyId: 'cmp-global-services' },
      tags: ['access', 'customer-success'],
      customFields: { serviceLevelAgreement: '4 business hours', rootCause: 'Role mapping' },
      metadata: { firstResponseDueAt: '2026-05-30T20:00:00Z' },
    },
    {
      id: 'tkt-onboarding-intake',
      subject: 'Collect onboarding intake documents',
      requesterId: 'con-elena-garcia',
      status: 'Open',
      priority: 'Medium',
      category: 'Onboarding',
      related: { companyId: 'cmp-northstar', dealId: 'deal-northstar-proposal' },
      tags: ['onboarding', 'documentation'],
      customFields: { serviceLevelAgreement: '2 business days', rootCause: null },
      metadata: { firstResponseDueAt: '2026-06-01T17:00:00Z' },
    },
  ],
};

export const relationshipMap = {
  Contact: ['Company', 'Deal', 'Activity', 'Ticket'],
  Company: ['Contact', 'Deal', 'Activity', 'Task', 'Ticket'],
  Deal: ['Company', 'Contact', 'Activity', 'Task', 'Ticket'],
  Activity: ['Contact', 'Company', 'Deal'],
  Task: ['Company', 'Deal'],
  Ticket: ['Contact', 'Company', 'Deal'],
  Material: ['PurchaseOrder', 'Delivery', 'SalesOrder'],
  PurchaseOrder: ['Material', 'Vendor', 'Plant'],
  Delivery: ['SalesOrder', 'Company', 'Material'],
};
