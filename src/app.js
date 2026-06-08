import {
  automationPlaybooks,
  auditTrail,
  billingRecords,
  crmEntitySchemas,
  databaseRules,
  dealServiceMap,
  documentVault,
  financeLedger,
  growthRoadmap,
  hrmsCertifications,
  hrmsEmployees,
  hrmsLeaveRequests,
  hrmsShiftPlans,
  industryProfiles,
  integrations,
  knowledgeBase,
  laborCapacity,
  marketingCampaigns,
  mockCrmData,
  monitoringSignals,
  pipelineBoardSettings,
  projectPortfolio,
  sapLogisticsModules,
  sapRoleAssignments,
  socControls,
  serviceCatalog,
} from './mock-data.js';

const authScreen = document.querySelector('[data-auth-screen]');
const workspace = document.querySelector('[data-workspace]');
const pageContent = document.querySelector('[data-page-content]');
const loginView = document.querySelector('[data-login-view]');
const registerView = document.querySelector('[data-register-view]');
const navLinks = [...document.querySelectorAll('[data-nav-link]')];

const appState = {
  authenticated: sessionStorage.getItem('crm-authenticated') === 'true',
  role: sessionStorage.getItem('crm-role') || 'Administrator',
  operationLog: [],
};

const formatCurrency = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
const formatDate = (value) => new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(new Date(value));
const initials = (name) => name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase();
const getUser = (id) => mockCrmData.users.find((user) => user.id === id);
const getCompany = (id) => mockCrmData.companies.find((company) => company.id === id);
const getContact = (id) => mockCrmData.contacts.find((contact) => contact.id === id);
const getCompanyDeals = (companyId) => mockCrmData.deals.filter((deal) => deal.companyId === companyId);
const getCompanyActivities = (companyId) => mockCrmData.activities.filter((activity) => activity.related.companyId === companyId);
const tags = (items = []) => items.map((tag) => `<span class="tag">${tag}</span>`).join('');

const permissionMatrix = {
  Administrator: ['*'],
  'Sales manager': ['create-contact', 'create-company', 'create-deal', 'attach-service', 'approve-deal', 'create-campaign', 'create-task', 'schedule-activity', 'export-report', 'run-automation', 'run-compliance-check', 'save-settings'],
  'Operations coordinator': ['create-delivery', 'create-project', 'upload-document', 'create-task', 'schedule-activity', 'approve-document', 'export-report', 'run-automation', 'run-compliance-check', 'resolve-signal', 'plan-shift', 'review-sap-role'],
  'Support agent': ['create-ticket', 'create-task', 'schedule-activity', 'create-article', 'export-report', 'resolve-signal'],
  'Finance user': ['create-invoice', 'add-finance-entry', 'approve-deal', 'export-report', 'export-csv', 'save-settings'],
  'HR manager': ['plan-shift', 'approve-leave', 'renew-certification', 'review-sap-role', 'export-report', 'export-csv', 'save-settings'],
};

const actionLabels = {
  'create-contact': 'Create contact',
  'create-company': 'Create company',
  'create-deal': 'Create deal',
  'create-service': 'Create service',
  'run-automation': 'Run automation',
  'create-campaign': 'Create campaign',
  'create-invoice': 'Create invoice',
  'add-finance-entry': 'Add finance entry',
  'upload-document': 'Upload document',
  'approve-document': 'Approve document',
  'create-project': 'Create project',
  'create-delivery': 'Create delivery order',
  'create-article': 'Create knowledge article',
  'connect-integration': 'Connect integration',
  'schedule-activity': 'Schedule activity',
  'create-task': 'Create task',
  'create-ticket': 'Create ticket',
  'export-report': 'Export report',
  'export-csv': 'Export CSV',
  'attach-service': 'Attach service',
  'approve-deal': 'Approve deal',
  'run-compliance-check': 'Run compliance check',
  'resolve-signal': 'Resolve signal',
  'plan-shift': 'Plan shift',
  'approve-leave': 'Approve leave',
  'renew-certification': 'Renew certification',
  'review-sap-role': 'Review SAP role',
  'save-settings': 'Save settings',
};

const canRun = (action) => {
  const permissions = permissionMatrix[appState.role] || [];
  return permissions.includes('*') || permissions.includes(action);
};

const actionButton = (action, label = actionLabels[action], style = 'primary-action') => (
  `<button class="${style}" type="button" data-action="${action}" ${canRun(action) ? '' : 'disabled'}>${label}</button>`
);

const actionGroup = (actions) => `<div class="action-group">${actions.map(([action, label, style]) => actionButton(action, label, style)).join('')}</div>`;
const nextId = (prefix, collection) => `${prefix}-${String(collection.length + 1).padStart(4, '0')}`;
const todayIso = () => new Date().toISOString().slice(0, 10);

const pageTitles = {
  dashboard: ['Dashboard', 'Monitor revenue, work, service, and operations from one command center.'],
  contacts: ['Contacts', 'Manage people, relationship context, owners, tags, and follow-up history.'],
  companies: ['Companies', 'Review account profiles, related contacts, open work, and custom fields.'],
  deals: ['Deals', 'Track opportunities, implementation work, service items, and forecast value.'],
  services: ['Services', 'Package CRM capabilities into reusable service lines that can grow over time.'],
  automation: ['Automation', 'Turn repeatable work into monitored playbooks across sales, service, and operations.'],
  marketing: ['Marketing', 'Manage campaigns, audiences, attribution, and conversion from one growth workspace.'],
  billing: ['Billing', 'Track subscription, retainer, and milestone invoices linked to customers and services.'],
  finance: ['Finance', 'Track forecasts, approvals, margin, invoice readiness, and revenue recognition.'],
  documents: ['Documents', 'Centralize contracts, proposals, templates, and approval-ready customer files.'],
  projects: ['Projects', 'Plan implementation, onboarding, and delivery work after the deal closes.'],
  logistics: ['Logistics', 'Connect CRM records with SAP-style material, purchasing, and delivery workflows.'],
  hrms: ['HRMS', 'Manage workforce capacity, SAP logistics roles, shifts, leave, and certifications.'],
  governance: ['Governance', 'Enforce database rules, approval policies, and SOC operating controls.'],
  monitoring: ['Monitoring', 'Observe operational signals, exceptions, SLA risk, and workflow health.'],
  audit: ['Audit', 'Review user actions, exports, approvals, configuration changes, and restricted workflows.'],
  knowledge: ['Knowledge', 'Create service articles that reduce ticket volume and speed up support.'],
  integrations: ['Integrations', 'Connect CRM Studio to email, accounting, ERP, analytics, and portal systems.'],
  activities: ['Activities', 'Coordinate calls, meetings, service reviews, and internal handoffs.'],
  tasks: ['Tasks', 'Prioritize accountable follow-up work across sales, service, and operations.'],
  tickets: ['Tickets', 'Resolve support and service requests with clear ownership and priority.'],
  reports: ['Reports', 'Read pipeline, activity, service, and account performance at a glance.'],
  settings: ['Settings', 'Configure identity, terminology, roles, statuses, and theme controls.'],
};

const route = () => {
  const name = window.location.hash.replace('#', '') || (appState.authenticated ? 'dashboard' : 'login');
  return pageTitles[name] ? name : 'dashboard';
};

const pageHeader = (name, action = '') => {
  const [title, subtitle] = pageTitles[name];
  return `
    <section class="page-header">
      <div>
        <p class="section-kicker">${name}</p>
        <h2>${title}</h2>
        <p>${subtitle}</p>
      </div>
      ${action}
    </section>
  `;
};

const metricCards = () => {
  const pipelineValue = mockCrmData.deals.reduce((sum, deal) => sum + deal.value, 0);
  const pendingTasks = mockCrmData.tasks.filter((task) => task.status !== 'Complete').length;
  const serviceRevenue = serviceCatalog.reduce((sum, service) => sum + service.monthlyRevenue, 0);
  return `
    <section class="metric-grid" aria-label="Workspace overview">
      <article class="metric-card"><span>Total contacts</span><strong>${mockCrmData.contacts.length.toLocaleString()}</strong><small>84 added this month</small></article>
      <article class="metric-card"><span>Active companies/accounts</span><strong>${mockCrmData.companies.length}</strong><small>Acme Corp recently updated</small></article>
      <article class="metric-card"><span>Open deals/opportunities</span><strong>${mockCrmData.deals.length}</strong><small>${formatCurrency(pipelineValue)} estimated pipeline</small></article>
      <article class="metric-card"><span>Active services</span><strong>${serviceCatalog.length}</strong><small>${formatCurrency(serviceRevenue)} monthly potential</small></article>
      <article class="metric-card"><span>Pending tasks</span><strong>${pendingTasks}</strong><small>12 due today</small></article>
      <article class="metric-card"><span>Upcoming activities</span><strong>${mockCrmData.activities.length}</strong><small>Calls, meetings, and check-ins</small></article>
      <article class="metric-card"><span>Open support/service tickets</span><strong>${mockCrmData.tickets.length}</strong><small>5 awaiting first response</small></article>
    </section>
  `;
};

const renderDashboard = () => `
  ${pageHeader('dashboard', actionGroup([['export-report'], ['create-delivery', 'New delivery', 'secondary-action'], ['create-ticket', 'Open ticket', 'secondary-action']]))}
  ${permissionPanel()}
  ${metricCards()}
  ${quickActions()}
  <section class="dashboard-grid">
    <article class="panel panel--wide">
      <div class="panel__header"><div><p class="section-kicker">Pipeline</p><h3>Pipeline value by stage</h3></div><a href="#deals">View all</a></div>
      ${barChart()}
    </article>
    <article class="panel">
      <div class="panel__header"><div><p class="section-kicker">Today</p><h3>Priority work</h3></div><span class="status-pill">Live</span></div>
      <div class="work-list">
        ${mockCrmData.tasks.map((task) => `<article class="work-item"><span>${task.priority}</span><strong>${task.title}</strong><small>${task.status} | Due ${formatDate(task.dueDate)}</small></article>`).join('')}
        ${mockCrmData.tickets.slice(0, 1).map((ticket) => `<article class="work-item"><span>${ticket.priority}</span><strong>${ticket.subject}</strong><small>${ticket.status} | ${ticket.category}</small></article>`).join('')}
      </div>
    </article>
  </section>
  <section class="chart-grid">
    <article class="panel chart-card"><div class="panel__header"><div><p class="section-kicker">Leads</p><h3>New leads over time</h3></div></div>${lineChart()}</article>
    <article class="panel chart-card"><div class="panel__header"><div><p class="section-kicker">Tasks</p><h3>Task completion rate</h3></div></div>${completionChart()}</article>
    <article class="panel chart-card"><div class="panel__header"><div><p class="section-kicker">Activities</p><h3>Activity timeline</h3></div></div>${activityTimeline()}</article>
  </section>
  ${growthSection()}
`;

const renderContacts = () => `
  ${pageHeader('contacts', actionGroup([['create-contact'], ['export-csv', 'Export contacts', 'secondary-action']]))}
  <section class="panel split-view">
    <div>
      <div class="toolbar"><input type="search" value="Maya" aria-label="Search contacts" /><select><option>All statuses</option><option>Decision maker</option><option>Evaluator</option></select><select><option>All owners</option><option>Avery Kim</option></select></div>
      ${recordTable(['Contact', 'Company', 'Status', 'Owner', 'Tags'], mockCrmData.contacts.map((contact) => {
        const company = getCompany(contact.companyId);
        const owner = getUser(company.ownerId);
        return [`<strong>${contact.name}</strong><small>${contact.email}</small>`, company.name, `<mark>${contact.status}</mark>`, owner.name, tags(contact.tags)];
      }))}
    </div>
    ${detailCard(mockCrmData.contacts[0])}
  </section>
`;

const detailCard = (contact) => {
  const company = getCompany(contact.companyId);
  const deals = getCompanyDeals(company.id);
  return `
    <aside class="detail-panel">
      <div class="person-card"><span class="avatar avatar--large">${initials(contact.name)}</span><div><p class="section-kicker">Selected contact</p><h3>${contact.name}</h3><p>${contact.role} at ${company.name}</p></div></div>
      <p>${contact.notes}</p>
      <dl class="facts">
        <div><dt>Phone</dt><dd>${contact.phone}</dd></div>
        <div><dt>Preferred channel</dt><dd>${contact.customFields.preferredChannel}</dd></div>
        <div><dt>Open pipeline</dt><dd>${formatCurrency(deals.reduce((sum, deal) => sum + deal.value, 0))}</dd></div>
      </dl>
      <div class="tag-list">${tags(contact.tags)}</div>
    </aside>
  `;
};

const renderCompanies = () => `
  ${pageHeader('companies', actionGroup([['create-company'], ['export-csv', 'Export companies', 'secondary-action']]))}
  <section class="company-grid">
    ${mockCrmData.companies.map((company) => {
      const owner = getUser(company.ownerId);
      const deals = getCompanyDeals(company.id);
      return `
        <article class="panel account-card">
          <div class="account-card__top"><span class="avatar">${initials(company.name)}</span><mark>${company.lifecycleStage}</mark></div>
          <h3>${company.name}</h3>
          <p>${company.industry} | ${company.size}</p>
          <dl class="facts">
            <div><dt>Owner</dt><dd>${owner.name}</dd></div>
            <div><dt>Pipeline</dt><dd>${formatCurrency(deals.reduce((sum, deal) => sum + deal.value, 0))}</dd></div>
            <div><dt>Website</dt><dd>${company.website.replace('https://', '')}</dd></div>
          </dl>
          <div class="tag-list">${tags(company.tags)}</div>
        </article>
      `;
    }).join('')}
  </section>
`;

const renderDeals = () => `
  ${pageHeader('deals', actionGroup([['create-deal'], ['attach-service', 'Attach service', 'secondary-action'], ['approve-deal', 'Approve deal', 'secondary-action'], ['run-compliance-check', 'Compliance check', 'secondary-action'], ['export-csv', 'Export deals', 'secondary-action']]))}
  <section class="deal-control-grid">
    <article class="panel">
      <div class="panel__header"><div><p class="section-kicker">Deal operations</p><h3>Pipeline control board</h3></div><span class="status-pill">DB rules active</span></div>
      ${dealOperationsTable()}
    </article>
    <article class="panel">
      <div class="panel__header"><div><p class="section-kicker">Services</p><h3>Attached service scope</h3></div><a href="#services">Manage catalog</a></div>
      ${dealServicesTable()}
    </article>
  </section>
  <section class="panel pipeline-panel">
    <div class="workflow-strip">${pipelineBoardSettings.workflowTypes.map((type) => `<span class="workflow-pill ${type === pipelineBoardSettings.activeWorkflowType ? 'workflow-pill--active' : ''}">${type}</span>`).join('')}</div>
    <div class="pipeline-board">
      ${pipelineBoardSettings.stages.map((stage) => {
        const deals = mockCrmData.deals.filter((deal) => deal.stage === stage.label);
        return `
          <section class="pipeline-column">
            <header><h3>${stage.label}</h3><strong>${formatCurrency(deals.reduce((sum, deal) => sum + deal.value, 0))}</strong></header>
            ${deals.map((deal) => `<article class="pipeline-card"><span>${Math.round(deal.probability * 100)}%</span><h4>${deal.title}</h4><p>${getCompany(deal.companyId).name}</p><small>${formatCurrency(deal.value)} | closes ${formatDate(deal.closeDate)}</small></article>`).join('') || '<p class="empty-state">No records in this stage.</p>'}
          </section>
        `;
      }).join('')}
    </div>
  </section>
  <section class="deal-control-grid">
    <article class="panel">
      <div class="panel__header"><div><p class="section-kicker">Finance tracking</p><h3>Forecast, margin, and revenue controls</h3></div><a href="#finance">Finance</a></div>
      ${financeLedgerTable()}
    </article>
    <article class="panel">
      <div class="panel__header"><div><p class="section-kicker">SOC / Rules</p><h3>Compliance readiness</h3></div><a href="#governance">Governance</a></div>
      ${rulesChecklist()}
    </article>
  </section>
  <section class="deal-control-grid">
    <article class="panel">
      <div class="panel__header"><div><p class="section-kicker">Monitoring</p><h3>Deal-related risk signals</h3></div><a href="#monitoring">Monitoring</a></div>
      ${monitoringList(monitoringSignals.filter((signal) => signal.relatedRecord.includes('deal') || signal.source === 'Finance'))}
    </article>
    <article class="panel">
      <div class="panel__header"><div><p class="section-kicker">Audit</p><h3>Recent deal audit events</h3></div><a href="#audit">Audit</a></div>
      ${auditList(auditTrail.filter((event) => event.area === 'Deals' || event.area === 'Reports'))}
    </article>
  </section>
`;

const renderServices = () => `
  ${pageHeader('services', actionGroup([['create-service'], ['export-csv', 'Export services', 'secondary-action']]))}
  <section class="service-grid">
    ${serviceCatalog.map((service) => {
      const owner = getUser(service.ownerId);
      return `
        <article class="panel service-card">
          <div class="service-card__top"><span class="status-pill">${service.status}</span><strong>${formatCurrency(service.monthlyRevenue)}/mo</strong></div>
          <div>
            <p class="section-kicker">${service.category}</p>
            <h3>${service.name}</h3>
          </div>
          <p>${service.growthPotential}</p>
          <div class="progress-track" aria-label="${service.name} adoption"><i style="--progress:${service.adoption * 100}%"></i></div>
          <dl class="facts"><div><dt>Owner</dt><dd>${owner.name}</dd></div><div><dt>Adoption</dt><dd>${Math.round(service.adoption * 100)}%</dd></div></dl>
          <div class="tag-list">${tags(service.connectedRecords)}</div>
        </article>
      `;
    }).join('')}
  </section>
  ${growthSection()}
`;

const renderAutomation = () => `
  ${pageHeader('automation', actionGroup([['run-automation'], ['export-csv', 'Export playbooks', 'secondary-action']]))}
  <section class="panel">${recordTable(['Playbook', 'Trigger', 'Action', 'Status', 'Impact'], automationPlaybooks.map((playbook) => [
    `<strong>${playbook.name}</strong>`,
    playbook.trigger,
    playbook.action,
    `<mark>${playbook.status}</mark>`,
    `${playbook.runsThisMonth} runs | ${playbook.savedHours} hours saved`,
  ]))}</section>
`;

const renderMarketing = () => `
  ${pageHeader('marketing', actionGroup([['create-campaign'], ['export-csv', 'Export campaigns', 'secondary-action']]))}
  <section class="company-grid">
    ${marketingCampaigns.map((campaign) => `
      <article class="panel account-card">
        <div class="account-card__top"><span class="avatar">${campaign.channel.slice(0, 2).toUpperCase()}</span><mark>${campaign.status}</mark></div>
        <h3>${campaign.name}</h3>
        <p>${campaign.channel} | ${campaign.audience}</p>
        <dl class="facts">
          <div><dt>Leads</dt><dd>${campaign.leads}</dd></div>
          <div><dt>Pipeline</dt><dd>${formatCurrency(campaign.influencedPipeline)}</dd></div>
          <div><dt>Conversion</dt><dd>${Math.round(campaign.conversionRate * 100)}%</dd></div>
        </dl>
      </article>
    `).join('')}
  </section>
`;

const renderBilling = () => `
  ${pageHeader('billing', actionGroup([['create-invoice'], ['export-csv', 'Export invoices', 'secondary-action']]))}
  <section class="panel">${recordTable(['Invoice', 'Company', 'Service', 'Amount', 'Status'], billingRecords.map((invoice) => {
    const company = getCompany(invoice.companyId);
    const service = serviceCatalog.find((item) => item.id === invoice.serviceId);
    return [`<strong>${invoice.id}</strong><small>${invoice.billingType} | due ${formatDate(invoice.dueDate)}</small>`, company.name, service.name, formatCurrency(invoice.amount), `<mark>${invoice.status}</mark>`];
  }))}</section>
`;

const renderFinance = () => `
  ${pageHeader('finance', actionGroup([['add-finance-entry'], ['approve-deal', 'Approve pending', 'secondary-action'], ['export-csv', 'Export finance', 'secondary-action']]))}
  <section class="deal-control-grid">
    <article class="panel">
      <div class="panel__header"><div><p class="section-kicker">Ledger</p><h3>Finance tracking</h3></div><span class="status-pill">Revenue controls</span></div>
      ${financeLedgerTable()}
    </article>
    <article class="panel">
      <div class="panel__header"><div><p class="section-kicker">Billing</p><h3>Invoice readiness</h3></div><a href="#billing">Billing</a></div>
      ${recordTable(['Invoice', 'Company', 'Amount', 'Status', 'Due'], billingRecords.map((invoice) => [invoice.id, getCompany(invoice.companyId).name, formatCurrency(invoice.amount), `<mark>${invoice.status}</mark>`, formatDate(invoice.dueDate)]))}
    </article>
  </section>
  <section class="panel">${recordTable(['Rule', 'Area', 'Severity', 'Status', 'Policy'], databaseRules.filter((rule) => rule.area === 'Finance' || rule.area === 'Billing').map((rule) => [rule.id, rule.area, rule.severity, `<mark>${rule.status}</mark>`, rule.rule]))}</section>
`;

const renderDocuments = () => `
  ${pageHeader('documents', actionGroup([['upload-document'], ['approve-document', 'Approve next', 'secondary-action'], ['export-csv', 'Export documents', 'secondary-action']]))}
  <section class="panel">${recordTable(['Document', 'Type', 'Company', 'Owner', 'Status'], documentVault.map((document) => [
    `<strong>${document.title}</strong><small>Updated ${formatDate(document.updatedAt)}</small>`,
    document.type,
    getCompany(document.companyId).name,
    getUser(document.ownerId).name,
    `<mark>${document.status}</mark>`,
  ]))}</section>
`;

const renderProjects = () => `
  ${pageHeader('projects', actionGroup([['create-project'], ['export-csv', 'Export projects', 'secondary-action']]))}
  <section class="service-grid">
    ${projectPortfolio.map((project) => `
      <article class="panel service-card">
        <div class="service-card__top"><span class="status-pill">${project.status}</span><strong>${formatCurrency(project.budget)}</strong></div>
        <h3>${project.name}</h3>
        <p>${getCompany(project.companyId).name} | ${getUser(project.ownerId).name}</p>
        <div class="progress-track" aria-label="${project.name} progress"><i style="--progress:${project.progress * 100}%"></i></div>
        <dl class="facts"><div><dt>Progress</dt><dd>${Math.round(project.progress * 100)}%</dd></div><div><dt>Due date</dt><dd>${formatDate(project.dueDate)}</dd></div></dl>
      </article>
    `).join('')}
  </section>
`;

const renderLogistics = () => `
  ${pageHeader('logistics', actionGroup([['create-delivery'], ['export-csv', 'Export logistics', 'secondary-action']]))}
  <section class="panel sap-logistics-panel">
    <div class="panel__header"><div><p class="section-kicker">SAP-style operations</p><h3>Logistics handling and ERP functions</h3><p>Model materials, sales orders, purchase orders, warehouse work, and outbound deliveries.</p></div></div>
    <div class="sap-module-grid">${sapLogisticsModules.map((module) => `<article class="sap-module-card"><strong>${module.code}</strong><div><h4>${module.name}</h4><p>${module.focus}</p></div></article>`).join('')}</div>
    <div class="logistics-layout">
      <section><div class="mini-heading"><p class="section-kicker">ATP / MRP</p><h3>Material availability and replenishment</h3></div><div class="logistics-card-grid">${mockCrmData.logistics.materials.map(materialCard).join('')}</div></section>
      <section class="panel"><div class="panel__header"><div><p class="section-kicker">Documents</p><h3>Purchase orders and deliveries</h3></div></div>${documentList()}</section>
    </div>
  </section>
  <section class="deal-control-grid">
    <article class="panel">
      <div class="panel__header"><div><p class="section-kicker">HRMS capacity</p><h3>Logistics labor coverage</h3></div><a href="#hrms">HRMS</a></div>
      ${laborCapacityTable()}
    </article>
    <article class="panel">
      <div class="panel__header"><div><p class="section-kicker">SAP access</p><h3>Role assignments for logistics</h3></div><a href="#hrms">Review roles</a></div>
      ${sapRoleTable()}
    </article>
  </section>
`;

const renderHrms = () => `
  ${pageHeader('hrms', actionGroup([['plan-shift'], ['approve-leave', 'Approve leave', 'secondary-action'], ['renew-certification', 'Renew cert', 'secondary-action'], ['review-sap-role', 'Review SAP role', 'secondary-action'], ['export-csv', 'Export HRMS', 'secondary-action']]))}
  <section class="hrms-summary-grid">
    <article class="metric-card"><span>Active employees</span><strong>${hrmsEmployees.length}</strong><small>Logistics and HRMS workforce</small></article>
    <article class="metric-card"><span>Shift plans</span><strong>${hrmsShiftPlans.length}</strong><small>${hrmsShiftPlans.filter((shift) => shift.status === 'Needs cover').length} need coverage</small></article>
    <article class="metric-card"><span>Certifications</span><strong>${hrmsCertifications.length}</strong><small>${hrmsCertifications.filter((cert) => cert.status !== 'Valid').length} renewal due</small></article>
    <article class="metric-card"><span>SAP roles</span><strong>${sapRoleAssignments.length}</strong><small>${sapRoleAssignments.filter((role) => role.risk === 'High').length} high-risk role</small></article>
  </section>
  <section class="deal-control-grid">
    <article class="panel">
      <div class="panel__header"><div><p class="section-kicker">Employees</p><h3>Workforce directory</h3></div><span class="status-pill">HRMS core</span></div>
      ${recordTable(['Employee', 'Department', 'Plant', 'Status', 'Utilization'], hrmsEmployees.map((employee) => [`<strong>${employee.name}</strong><small>${employee.role}</small>`, employee.department, employee.plant, `<mark>${employee.status}</mark>`, `${Math.round(employee.utilization * 100)}%`]))}
    </article>
    <article class="panel">
      <div class="panel__header"><div><p class="section-kicker">SAP logistics</p><h3>Shift and document staffing</h3></div><span class="status-pill">Plant coverage</span></div>
      ${shiftPlanTable()}
    </article>
  </section>
  <section class="deal-control-grid">
    <article class="panel">
      <div class="panel__header"><div><p class="section-kicker">Training</p><h3>Certifications and safety readiness</h3></div><span class="status-pill">Compliance</span></div>
      ${certificationTable()}
    </article>
    <article class="panel">
      <div class="panel__header"><div><p class="section-kicker">Access control</p><h3>SAP role assignments</h3></div><span class="status-pill">SoD review</span></div>
      ${sapRoleTable()}
    </article>
  </section>
  <section class="deal-control-grid">
    <article class="panel">
      <div class="panel__header"><div><p class="section-kicker">Leave</p><h3>Coverage-aware leave requests</h3></div><span class="status-pill">Workflow</span></div>
      ${leaveTable()}
    </article>
    <article class="panel">
      <div class="panel__header"><div><p class="section-kicker">Capacity</p><h3>Labor planning by work center</h3></div><span class="status-pill">SAP linked</span></div>
      ${laborCapacityTable()}
    </article>
  </section>
`;

const renderGovernance = () => `
  ${pageHeader('governance', actionGroup([['run-compliance-check'], ['export-csv', 'Export controls', 'secondary-action']]))}
  <section class="deal-control-grid">
    <article class="panel">
      <div class="panel__header"><div><p class="section-kicker">Database rules</p><h3>Enforced data and workflow rules</h3></div><span class="status-pill">Policy layer</span></div>
      ${recordTable(['Rule', 'Area', 'Severity', 'Status', 'Requirement'], databaseRules.map((rule) => [rule.id, rule.area, rule.severity, `<mark>${rule.status}</mark>`, rule.rule]))}
    </article>
    <article class="panel">
      <div class="panel__header"><div><p class="section-kicker">SOC implementation</p><h3>Operating controls</h3></div><span class="status-pill">SOC ready</span></div>
      ${socControlsTable()}
    </article>
  </section>
`;

const renderMonitoring = () => `
  ${pageHeader('monitoring', actionGroup([['resolve-signal'], ['run-compliance-check', 'Run checks', 'secondary-action'], ['export-csv', 'Export signals', 'secondary-action']]))}
  <section class="monitoring-grid">
    ${monitoringSignals.map((signal) => `
      <article class="panel signal-card signal-card--${signal.severity.toLowerCase()}">
        <div class="service-card__top"><span class="status-pill">${signal.status}</span><strong>${signal.severity}</strong></div>
        <p class="section-kicker">${signal.source}</p>
        <h3>${signal.signal}</h3>
        <p>Related record: ${signal.relatedRecord}</p>
        ${actionButton('resolve-signal', 'Resolve signal', 'secondary-action')}
      </article>
    `).join('')}
  </section>
`;

const renderAudit = () => `
  ${pageHeader('audit', actionGroup([['export-report', 'Export audit report'], ['export-csv', 'Export audit CSV', 'secondary-action']]))}
  <section class="panel">
    ${auditList([...appState.operationLog.map((event, index) => ({ id: `session-${index + 1}`, actor: appState.role, action: event.message, area: event.action, result: 'Allowed', at: event.at })), ...auditTrail])}
  </section>
`;

const materialCard = (material) => {
  const projected = material.availableQty - material.reservedQty;
  return `<article class="logistics-card"><div><span>${material.sku}</span><h4>${material.description}</h4></div><dl class="facts"><div><dt>Plant / bin</dt><dd>${material.plant} | ${material.storageLocation}</dd></div><div><dt>Available</dt><dd>${material.availableQty}</dd></div><div><dt>Reserved</dt><dd>${material.reservedQty}</dd></div><div><dt>Projected</dt><dd>${projected}</dd></div></dl></article>`;
};

const documentList = () => {
  const purchaseOrders = mockCrmData.logistics.purchaseOrders.map((po) => `<article class="work-item"><span>${po.status}</span><strong>${po.id} | ${po.vendor}</strong><small>${po.receivedQty}/${po.orderedQty} received | ETA ${formatDate(po.expectedReceiptDate)}</small></article>`);
  const deliveries = mockCrmData.logistics.deliveries.map((delivery) => `<article class="work-item"><span>${delivery.status}</span><strong>${delivery.id} | ${getCompany(delivery.shipToCompanyId).name}</strong><small>${delivery.carrier} | ship ${formatDate(delivery.plannedShipDate)}</small></article>`);
  return `<div class="work-list">${[...purchaseOrders, ...deliveries].join('')}</div>`;
};

const dealOperationsTable = () => recordTable(['Deal', 'Company', 'Stage', 'Value', 'Approval'], mockCrmData.deals.map((deal) => {
  const ledger = financeLedger.find((entry) => entry.dealId === deal.id);
  return [`<strong>${deal.title}</strong><small>${deal.id}</small>`, getCompany(deal.companyId).name, `<mark>${deal.stage}</mark>`, formatCurrency(deal.value), ledger?.status ?? 'No finance entry'];
}));

const dealServicesTable = () => recordTable(['Deal', 'Service', 'Status', 'Margin', 'Approval'], dealServiceMap.map((item) => {
  const deal = mockCrmData.deals.find((record) => record.id === item.dealId);
  const service = serviceCatalog.find((record) => record.id === item.serviceId);
  return [deal?.title ?? item.dealId, service?.name ?? item.serviceId, `<mark>${item.status}</mark>`, `${Math.round(item.margin * 100)}%`, item.approval];
}));

const financeLedgerTable = () => recordTable(['Entry', 'Deal', 'Company', 'Amount', 'Status'], financeLedger.map((entry) => {
  const deal = mockCrmData.deals.find((record) => record.id === entry.dealId);
  return [`<strong>${entry.id}</strong><small>${entry.type} | ${formatDate(entry.recognitionDate)}</small>`, deal?.title ?? entry.dealId, getCompany(entry.companyId).name, formatCurrency(entry.amount), `<mark>${entry.status}</mark>`];
}));

const rulesChecklist = () => `
  <div class="control-list">
    ${databaseRules.slice(0, 4).map((rule) => `<article><span>${rule.severity}</span><strong>${rule.area}</strong><p>${rule.rule}</p><mark>${rule.status}</mark></article>`).join('')}
  </div>
`;

const socControlsTable = () => recordTable(['Control', 'Domain', 'Owner', 'Status', 'Evidence'], socControls.map((control) => [control.id, control.domain, getUser(control.ownerId).name, `<mark>${control.status}</mark>`, control.evidence]));

const monitoringList = (signals) => `
  <div class="work-list">
    ${signals.map((signal) => `<article class="work-item"><span>${signal.severity}</span><strong>${signal.signal}</strong><small>${signal.source} | ${signal.status} | ${signal.relatedRecord}</small></article>`).join('') || '<p class="empty-state">No active signals.</p>'}
  </div>
`;

const auditList = (events) => recordTable(['Event', 'Actor', 'Area', 'Result', 'Time'], events.map((event) => [`<strong>${event.action}</strong><small>${event.id}</small>`, event.actor, event.area, `<mark>${event.result}</mark>`, formatDate(event.at)]));

const getEmployee = (employeeId) => hrmsEmployees.find((employee) => employee.id === employeeId);

const shiftPlanTable = () => recordTable(['Employee', 'Plant / center', 'Date', 'Document', 'Status'], hrmsShiftPlans.map((shift) => {
  const employee = getEmployee(shift.employeeId);
  return [`<strong>${employee?.name ?? shift.employeeId}</strong><small>${shift.shift}</small>`, `${shift.plant} | ${shift.workCenter}`, formatDate(shift.date), shift.assignedDocument, `<mark>${shift.status}</mark>`];
}));

const certificationTable = () => recordTable(['Employee', 'Certification', 'Required for', 'Expires', 'Status'], hrmsCertifications.map((certification) => {
  const employee = getEmployee(certification.employeeId);
  return [employee?.name ?? certification.employeeId, certification.name, certification.requiredFor, formatDate(certification.expiresAt), `<mark>${certification.status}</mark>`];
}));

const leaveTable = () => recordTable(['Employee', 'Dates', 'Status', 'Impact', 'Action'], hrmsLeaveRequests.map((request) => {
  const employee = getEmployee(request.employeeId);
  return [employee?.name ?? request.employeeId, `${formatDate(request.dateFrom)} - ${formatDate(request.dateTo)}`, `<mark>${request.status}</mark>`, request.impact, actionButton('approve-leave', 'Approve', 'secondary-action')];
}));

const sapRoleTable = () => recordTable(['Employee', 'SAP role', 'Module', 'Risk', 'Status'], sapRoleAssignments.map((assignment) => {
  const employee = getEmployee(assignment.employeeId);
  return [employee?.name ?? assignment.employeeId, assignment.role, assignment.module, assignment.risk, `<mark>${assignment.status}</mark>`];
}));

const laborCapacityTable = () => recordTable(['Plant', 'Work center', 'Required', 'Scheduled', 'Status'], laborCapacity.map((capacity) => [capacity.plant, capacity.workCenter, `${capacity.requiredHours}h`, `${capacity.scheduledHours}h`, `<mark>${capacity.status}</mark>`]));

const renderActivities = () => `
  ${pageHeader('activities', actionGroup([['schedule-activity'], ['export-csv', 'Export activities', 'secondary-action']]))}
  <section class="panel">${recordTable(['Activity', 'Related company', 'Owner', 'Date', 'Outcome'], mockCrmData.activities.map((activity) => [activity.type, getCompany(activity.related.companyId).name, getUser(activity.ownerId).name, formatDate(activity.date), activity.customFields.meetingOutcome]))}</section>
`;

const renderTasks = () => `
  ${pageHeader('tasks', actionGroup([['create-task'], ['export-csv', 'Export tasks', 'secondary-action']]))}
  <section class="task-board">${['High', 'Medium', 'Low'].map((priority) => `<article class="panel task-column"><h3>${priority} priority</h3>${mockCrmData.tasks.filter((task) => task.priority === priority).map((task) => `<div class="work-item"><span>${task.status}</span><strong>${task.title}</strong><small>${getUser(task.assigneeId).name} | ${formatDate(task.dueDate)}</small></div>`).join('') || '<p class="empty-state">No tasks queued.</p>'}</article>`).join('')}</section>
`;

const renderTickets = () => `
  ${pageHeader('tickets', actionGroup([['create-ticket'], ['export-csv', 'Export tickets', 'secondary-action']]))}
  <section class="panel">${recordTable(['Ticket', 'Requester', 'Company', 'Status', 'Priority'], mockCrmData.tickets.map((ticket) => {
    const requester = getContact(ticket.requesterId);
    return [ticket.subject, requester.name, getCompany(ticket.related.companyId).name, `<mark>${ticket.status}</mark>`, ticket.priority];
  }))}</section>
`;

const renderKnowledge = () => `
  ${pageHeader('knowledge', actionGroup([['create-article'], ['export-csv', 'Export articles', 'secondary-action']]))}
  <section class="panel">${recordTable(['Article', 'Category', 'Status', 'Views', 'Helpful'], knowledgeBase.map((article) => [
    `<strong>${article.title}</strong>`,
    article.category,
    `<mark>${article.status}</mark>`,
    article.views,
    `${Math.round(article.helpfulRate * 100)}%`,
  ]))}</section>
`;

const renderIntegrations = () => `
  ${pageHeader('integrations', actionGroup([['connect-integration'], ['export-csv', 'Export integrations', 'secondary-action']]))}
  <section class="company-grid">
    ${integrations.map((integration) => `
      <article class="panel account-card">
        <div class="account-card__top"><span class="avatar">${integration.name.slice(0, 2).toUpperCase()}</span><mark>${integration.status}</mark></div>
        <h3>${integration.name}</h3>
        <p>${integration.provider}</p>
        <dl class="facts"><div><dt>Health</dt><dd>${integration.health}</dd></div><div><dt>Next step</dt><dd>${integration.nextStep}</dd></div></dl>
      </article>
    `).join('')}
  </section>
`;

const renderReports = () => `
  ${pageHeader('reports', actionGroup([['export-report'], ['export-csv', 'Export CSV', 'secondary-action']]))}
  ${metricCards()}
  <section class="chart-grid chart-grid--reports">
    <article class="panel chart-card"><div class="panel__header"><div><p class="section-kicker">Pipeline</p><h3>Pipeline value by stage</h3></div></div>${barChart()}</article>
    <article class="panel chart-card"><div class="panel__header"><div><p class="section-kicker">Leads</p><h3>New leads over time</h3></div></div>${lineChart()}</article>
    <article class="panel chart-card"><div class="panel__header"><div><p class="section-kicker">Tasks</p><h3>Task completion rate</h3></div></div>${completionChart()}</article>
    <article class="panel chart-card"><div class="panel__header"><div><p class="section-kicker">Activities</p><h3>Activity timeline</h3></div></div>${activityTimeline()}</article>
  </section>
`;

const renderSettings = () => `
  ${pageHeader('settings', actionGroup([['save-settings'], ['export-report', 'Export audit', 'secondary-action']]))}
  <section class="settings-layout">
    <form class="panel settings-form">
      <label><span>Company name</span><input type="text" value="Blue Ridge Health Partners" /></label>
      <label><span>Workspace template</span><select>${industryProfiles.map((profile) => `<option>${profile.label}</option>`).join('')}</select></label>
      <label><span>Current role</span><select data-role-select>${Object.keys(permissionMatrix).map((role) => `<option ${role === appState.role ? 'selected' : ''}>${role}</option>`).join('')}</select></label>
      <label><span>Primary color</span><input type="color" value="#2563eb" /></label>
      <label><span>Default currency</span><select><option>USD</option><option>EUR</option><option>GBP</option></select></label>
      <div class="settings-section"><h3>User roles</h3><label class="check-row"><input type="checkbox" checked /> Administrator</label><label class="check-row"><input type="checkbox" checked /> Sales manager</label><label class="check-row"><input type="checkbox" checked /> Support agent</label><label class="check-row"><input type="checkbox" /> External partner</label></div>
      <div class="settings-section"><h3>Permission matrix</h3>${permissionMatrixView()}</div>
      <div class="settings-section"><h3>Lifecycle labels</h3><div class="tag-list">${['New inquiry', 'Qualified', 'Active client', 'At risk', 'Renewal'].map((item) => `<span class="tag">${item}</span>`).join('')}</div></div>
      <div class="settings-section"><h3>Enabled services</h3><div class="tag-list">${['Services', 'Deals control', 'Finance', 'Automation', 'Marketing', 'Billing', 'Documents', 'Projects', 'Logistics', 'HRMS', 'Governance', 'Monitoring', 'Audit', 'Knowledge', 'Integrations'].map((item) => `<span class="tag">${item}</span>`).join('')}</div></div>
    </form>
    <aside class="panel settings-preview"><p class="section-kicker">Preview</p><h3>Blue Ridge Health Partners CRM</h3><p>Healthcare / Wellness template with custom statuses, role-based access, and configurable fields.</p>${detailCard(mockCrmData.contacts[0])}</aside>
  </section>
`;

const recordTable = (headers, rows) => `
  <div class="record-table" role="table">
    <div class="record-table__row record-table__row--head" role="row">${headers.map((header) => `<span role="columnheader">${header}</span>`).join('')}</div>
    ${rows.map((row) => `<div class="record-table__row" role="row">${row.map((cell) => `<span role="cell">${cell}</span>`).join('')}</div>`).join('')}
  </div>
`;

const growthSection = () => `
  <section class="panel growth-panel">
    <div class="panel__header"><div><p class="section-kicker">Growth roadmap</p><h3>Potential improvement path</h3></div><span class="status-pill">Expandable</span></div>
    <div class="growth-grid">
      ${growthRoadmap.map((item) => `<article><span>${item.quarter}</span><strong>${item.focus}</strong><p>${item.outcome}</p></article>`).join('')}
    </div>
  </section>
`;

const quickActions = () => `
  <section class="panel quick-actions-panel">
    <div class="panel__header"><div><p class="section-kicker">Enabled functions</p><h3>Operational command center</h3></div><span class="status-pill">${appState.role}</span></div>
    <div class="quick-action-grid">
      ${[
        ['create-contact', 'Create a customer record'],
        ['create-deal', 'Start a sales opportunity'],
        ['create-delivery', 'Start new delivery order'],
        ['plan-shift', 'Plan logistics shift'],
        ['create-invoice', 'Create billing invoice'],
        ['add-finance-entry', 'Track finance entry'],
        ['upload-document', 'Upload customer document'],
        ['create-project', 'Launch project work'],
        ['run-compliance-check', 'Run SOC check'],
        ['create-ticket', 'Open service ticket'],
        ['export-report', 'Export executive report'],
      ].map(([action, description]) => `
        <button type="button" data-action="${action}" ${canRun(action) ? '' : 'disabled'}>
          <strong>${actionLabels[action]}</strong>
          <span>${description}</span>
        </button>
      `).join('')}
    </div>
  </section>
`;

const permissionPanel = () => `
  <section class="permission-strip" aria-label="Current permissions">
    <span>Role: <strong>${appState.role}</strong></span>
    <span>${canRun('export-report') ? 'Reports export enabled' : 'Reports export restricted'}</span>
    <span>${canRun('create-delivery') ? 'Delivery orders enabled' : 'Delivery orders restricted'}</span>
    <span>${canRun('create-invoice') ? 'Billing enabled' : 'Billing restricted'}</span>
    <span>${canRun('plan-shift') ? 'HRMS staffing enabled' : 'HRMS staffing restricted'}</span>
    <span>${canRun('run-compliance-check') ? 'SOC checks enabled' : 'SOC checks restricted'}</span>
  </section>
`;

const permissionMatrixView = () => `
  <div class="permission-grid">
    ${Object.entries(permissionMatrix).map(([role, permissions]) => `
      <article>
        <strong>${role}</strong>
        <span>${permissions.includes('*') ? 'All permissions' : permissions.map((permission) => actionLabels[permission] || permission).join(', ')}</span>
      </article>
    `).join('')}
  </div>
`;

const barChart = () => {
  const totals = pipelineBoardSettings.stages.map((stage) => mockCrmData.deals.filter((deal) => deal.stage === stage.label).reduce((sum, deal) => sum + deal.value, 0));
  const max = Math.max(...totals, 1);
  return `<div class="bar-chart">${pipelineBoardSettings.stages.slice(0, 4).map((stage, index) => `<div class="bar-chart__item" style="--bar-size:${(totals[index] / max) * 100}%"><span>${stage.label}</span><div><i></i></div><strong>${formatCurrency(totals[index])}</strong></div>`).join('')}</div>`;
};

const lineChart = () => `
  <div class="line-chart" role="img" aria-label="New leads over time">
    <svg viewBox="0 0 320 160" aria-hidden="true" focusable="false"><polyline points="12,126 68,104 124,112 180,72 236,84 292,38" /><circle cx="12" cy="126" r="5" /><circle cx="68" cy="104" r="5" /><circle cx="124" cy="112" r="5" /><circle cx="180" cy="72" r="5" /><circle cx="236" cy="84" r="5" /><circle cx="292" cy="38" r="5" /></svg>
    <div class="chart-labels"><span>Week 1</span><span>Week 6</span></div>
  </div>
`;

const completionChart = () => `<div class="completion-chart"><div class="completion-chart__ring"><strong>76%</strong><span>Completed</span></div><ul><li><span class="dot dot--primary"></span>Completed tasks</li><li><span class="dot"></span>Remaining tasks</li></ul></div>`;

const activityTimeline = () => `<div class="timeline-chart">${mockCrmData.activities.map((activity) => `<article><span>${formatDate(activity.date)}</span><strong>${activity.type}</strong><small>${getCompany(activity.related.companyId).name}</small></article>`).join('')}</div>`;

const reportPayload = () => ({
  exportedAt: new Date().toISOString(),
  exportedByRole: appState.role,
  summary: {
    contacts: mockCrmData.contacts.length,
    companies: mockCrmData.companies.length,
    deals: mockCrmData.deals.length,
    services: serviceCatalog.length,
    deliveries: mockCrmData.logistics.deliveries.length,
    tickets: mockCrmData.tickets.length,
    invoices: billingRecords.length,
    monitoringSignals: monitoringSignals.length,
    databaseRules: databaseRules.length,
    socControls: socControls.length,
    employees: hrmsEmployees.length,
    shiftPlans: hrmsShiftPlans.length,
  },
  services: serviceCatalog,
  deals: mockCrmData.deals,
  deliveries: mockCrmData.logistics.deliveries,
  billing: billingRecords,
  financeLedger,
  databaseRules,
  socControls,
  monitoringSignals,
  hrms: {
    employees: hrmsEmployees,
    shifts: hrmsShiftPlans,
    certifications: hrmsCertifications,
    leaveRequests: hrmsLeaveRequests,
    sapRoles: sapRoleAssignments,
    capacity: laborCapacity,
  },
  auditTrail: [...appState.operationLog, ...auditTrail],
  projects: projectPortfolio,
  tickets: mockCrmData.tickets,
  operationLog: appState.operationLog,
});

const tableDataByRoute = () => ({
  contacts: mockCrmData.contacts,
  companies: mockCrmData.companies,
  deals: mockCrmData.deals,
  services: serviceCatalog,
  automation: automationPlaybooks,
  marketing: marketingCampaigns,
  billing: billingRecords,
  finance: financeLedger,
  documents: documentVault,
  projects: projectPortfolio,
  logistics: mockCrmData.logistics.deliveries,
  hrms: [...hrmsEmployees, ...hrmsShiftPlans, ...hrmsCertifications, ...hrmsLeaveRequests, ...sapRoleAssignments, ...laborCapacity],
  governance: [...databaseRules, ...socControls],
  monitoring: monitoringSignals,
  audit: [...appState.operationLog, ...auditTrail],
  knowledge: knowledgeBase,
  integrations,
  activities: mockCrmData.activities,
  tasks: mockCrmData.tasks,
  tickets: mockCrmData.tickets,
  reports: [reportPayload().summary],
});

const flattenValue = (value) => {
  if (value === null || value === undefined) return '';
  if (typeof value === 'object') return JSON.stringify(value).replaceAll('"', '""');
  return String(value).replaceAll('"', '""');
};

const downloadFile = (filename, mimeType, content) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
};

const exportReport = () => {
  downloadFile(`crm-report-${todayIso()}.json`, 'application/json', JSON.stringify(reportPayload(), null, 2));
  logOperation('export-report', 'Executive JSON report exported.');
};

const exportCsv = () => {
  const currentRoute = route();
  const rows = tableDataByRoute()[currentRoute] || [reportPayload().summary];
  const headers = [...new Set(rows.flatMap((row) => Object.keys(row)))];
  const csv = [headers.join(','), ...rows.map((row) => headers.map((header) => `"${flattenValue(row[header])}"`).join(','))].join('\n');
  downloadFile(`crm-${currentRoute}-${todayIso()}.csv`, 'text/csv', csv);
  logOperation('export-csv', `${currentRoute} CSV exported.`);
};

const showToast = (message) => {
  const toastStack = getToastStack();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toastStack.append(toast);
  window.setTimeout(() => toast.remove(), 3600);
};

const getToastStack = () => {
  let stack = document.querySelector('[data-toast-stack]');
  if (!stack) {
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    stack.dataset.toastStack = '';
    document.body.append(stack);
  }
  return stack;
};

const logOperation = (action, message) => {
  appState.operationLog.unshift({ action, message, role: appState.role, at: new Date().toISOString() });
  showToast(message);
  renderApp();
};

const showModal = (title, body, onSubmit) => {
  let modalRoot = document.querySelector('[data-modal-root]');
  if (!modalRoot) {
    modalRoot = document.createElement('div');
    modalRoot.dataset.modalRoot = '';
    document.body.append(modalRoot);
  }

  modalRoot.innerHTML = `
    <div class="modal-backdrop" role="presentation">
      <form class="modal-card" data-action-form>
        <div class="modal-card__header">
          <div><p class="section-kicker">Enabled action</p><h3>${title}</h3></div>
          <button type="button" class="icon-button modal-close" data-close-modal>Close</button>
        </div>
        <div class="modal-fields">${body}</div>
        <div class="action-group">
          <button class="secondary-action" type="button" data-close-modal>Cancel</button>
          <button class="primary-action" type="submit">Run action</button>
        </div>
      </form>
    </div>
  `;

  modalRoot.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', () => {
    modalRoot.innerHTML = '';
  }));

  modalRoot.querySelector('[data-action-form]').addEventListener('submit', (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget).entries());
    onSubmit(values);
    modalRoot.innerHTML = '';
  });
};

const companyOptions = () => mockCrmData.companies.map((company) => `<option value="${company.id}">${company.name}</option>`).join('');
const userOptions = () => mockCrmData.users.map((user) => `<option value="${user.id}">${user.name}</option>`).join('');
const serviceOptions = () => serviceCatalog.map((service) => `<option value="${service.id}">${service.name}</option>`).join('');
const materialOptions = () => mockCrmData.logistics.materials.map((material) => `<option value="${material.id}">${material.sku} | ${material.description}</option>`).join('');

const field = (name, label, value = '', type = 'text') => `<label><span>${label}</span><input name="${name}" type="${type}" value="${value}" required /></label>`;
const selectField = (name, label, options) => `<label><span>${label}</span><select name="${name}" required>${options}</select></label>`;

const createDelivery = () => showModal('Start new delivery order', `
  ${selectField('companyId', 'Ship-to company', companyOptions())}
  ${selectField('materialId', 'Material', materialOptions())}
  ${field('quantity', 'Quantity', '12', 'number')}
  ${field('carrier', 'Carrier', 'Example Freight')}
  ${field('route', 'Route', 'MW-04')}
  ${field('plannedShipDate', 'Planned ship date', todayIso(), 'date')}
`, (values) => {
  const salesOrderId = `so-${50000140 + mockCrmData.logistics.deliveries.length}`;
  mockCrmData.logistics.salesOrders.push({
    id: salesOrderId,
    companyId: values.companyId,
    requestedDeliveryDate: values.plannedShipDate,
    status: 'Delivery created',
    items: [{ materialId: values.materialId, quantity: Number(values.quantity), confirmedQty: Number(values.quantity) }],
  });
  mockCrmData.logistics.deliveries.unshift({
    id: `dlv-${80004520 + mockCrmData.logistics.deliveries.length}`,
    salesOrderId,
    shipToCompanyId: values.companyId,
    status: 'Created',
    carrier: values.carrier,
    route: values.route,
    plannedShipDate: values.plannedShipDate,
    trackingNumber: null,
    handlingUnitCount: 1,
  });
  logOperation('create-delivery', 'Delivery order created and linked to a new sales order.');
});

const createRecord = (action) => {
  const currentDate = todayIso();
  const creators = {
    'create-contact': () => showModal('Create contact', `${field('name', 'Name', 'Taylor Morgan')}${field('email', 'Email', 'taylor.morgan@example.com', 'email')}${field('role', 'Role', 'Operations Lead')}${selectField('companyId', 'Company', companyOptions())}`, (values) => {
      mockCrmData.contacts.unshift({ id: nextId('con', mockCrmData.contacts), name: values.name, email: values.email, phone: '+1 (555) 010-0199', role: values.role, companyId: values.companyId, status: 'New inquiry', tags: ['new'], notes: 'Created from enabled CRM action.', customFields: { preferredChannel: 'email' }, metadata: { source: 'manual action', lastContactedAt: currentDate } });
      logOperation(action, 'Contact created.');
    }),
    'create-company': () => showModal('Create company', `${field('name', 'Company name', 'Summit Works')}${field('industry', 'Industry', 'Professional Services')}${selectField('ownerId', 'Owner', userOptions())}`, (values) => {
      mockCrmData.companies.unshift({ id: nextId('cmp', mockCrmData.companies), name: values.name, industry: values.industry, size: '1-50 employees', website: 'https://example.com', ownerId: values.ownerId, lifecycleStage: 'Lead', tags: ['new-account'], customFields: {}, metadata: { source: 'manual action', lastUpdated: currentDate } });
      logOperation(action, 'Company created.');
    }),
    'create-deal': () => showModal('Create deal', `${field('title', 'Deal title', 'New services opportunity')}${selectField('companyId', 'Company', companyOptions())}${field('value', 'Value', '25000', 'number')}${field('closeDate', 'Close date', currentDate, 'date')}`, (values) => {
      mockCrmData.deals.unshift({ id: nextId('deal', mockCrmData.deals), title: values.title, companyId: values.companyId, value: Number(values.value), stage: 'New', closeDate: values.closeDate, ownerId: 'usr-avery-kim', probability: 0.25, tags: ['new'], customFields: { forecastCategory: 'Pipeline' }, metadata: { sourceCampaign: 'manual action', updatedBy: 'usr-avery-kim' } });
      logOperation(action, 'Deal created.');
    }),
    'create-service': () => showModal('Create service', `${field('name', 'Service name', 'Customer portal package')}${field('category', 'Category', 'Expansion')}${selectField('ownerId', 'Owner', userOptions())}${field('monthlyRevenue', 'Monthly revenue', '8600', 'number')}`, (values) => {
      serviceCatalog.unshift({ id: nextId('service', serviceCatalog), name: values.name, category: values.category, ownerId: values.ownerId, status: 'Pilot', monthlyRevenue: Number(values.monthlyRevenue), adoption: 0.2, growthPotential: 'Newly enabled service line ready for process design.', connectedRecords: ['Contacts', 'Projects', 'Billing'] });
      logOperation(action, 'Service enabled.');
    }),
    'create-campaign': () => showModal('Create campaign', `${field('name', 'Campaign name', 'Customer portal launch')}${field('channel', 'Channel', 'Email')}${field('audience', 'Audience', 'Existing customers')}`, (values) => {
      marketingCampaigns.unshift({ id: nextId('camp', marketingCampaigns), name: values.name, channel: values.channel, audience: values.audience, status: 'Planned', leads: 0, influencedPipeline: 0, conversionRate: 0 });
      logOperation(action, 'Campaign created.');
    }),
    'create-invoice': () => showModal('Create invoice', `${selectField('companyId', 'Company', companyOptions())}${selectField('serviceId', 'Service', serviceOptions())}${field('amount', 'Amount', '12000', 'number')}${field('dueDate', 'Due date', currentDate, 'date')}`, (values) => {
      billingRecords.unshift({ id: `inv-${10048 + billingRecords.length}`, companyId: values.companyId, serviceId: values.serviceId, amount: Number(values.amount), status: 'Draft', dueDate: values.dueDate, billingType: 'Manual' });
      logOperation(action, 'Invoice draft created.');
    }),
    'add-finance-entry': () => showModal('Add finance entry', `${selectField('dealId', 'Deal', mockCrmData.deals.map((deal) => `<option value="${deal.id}">${deal.title}</option>`).join(''))}${field('amount', 'Amount', '18000', 'number')}${field('type', 'Type', 'Forecast')}${field('recognitionDate', 'Recognition date', currentDate, 'date')}`, (values) => {
      const deal = mockCrmData.deals.find((record) => record.id === values.dealId);
      financeLedger.unshift({ id: nextId('fin', financeLedger), dealId: values.dealId, companyId: deal.companyId, type: values.type, amount: Number(values.amount), status: 'Pending approval', recognitionDate: values.recognitionDate });
      logOperation(action, 'Finance ledger entry added.');
    }),
    'upload-document': () => showModal('Upload document', `${field('title', 'Document title', 'Customer approval packet')}${field('type', 'Type', 'Approval')}${selectField('companyId', 'Company', companyOptions())}${selectField('ownerId', 'Owner', userOptions())}`, (values) => {
      documentVault.unshift({ id: nextId('doc', documentVault), title: values.title, type: values.type, companyId: values.companyId, ownerId: values.ownerId, status: 'Needs approval', updatedAt: currentDate });
      logOperation(action, 'Document uploaded.');
    }),
    'create-project': () => showModal('Create project', `${field('name', 'Project name', 'Customer portal rollout')}${selectField('companyId', 'Company', companyOptions())}${selectField('ownerId', 'Owner', userOptions())}${field('budget', 'Budget', '32000', 'number')}${field('dueDate', 'Due date', currentDate, 'date')}`, (values) => {
      projectPortfolio.unshift({ id: nextId('proj', projectPortfolio), name: values.name, companyId: values.companyId, ownerId: values.ownerId, status: 'Planning', progress: 0.05, budget: Number(values.budget), dueDate: values.dueDate });
      logOperation(action, 'Project launched.');
    }),
    'create-article': () => showModal('Create knowledge article', `${field('title', 'Article title', 'How to prepare delivery documents')}${field('category', 'Category', 'Logistics')}`, (values) => {
      knowledgeBase.unshift({ id: nextId('kb', knowledgeBase), title: values.title, category: values.category, status: 'Draft', views: 0, helpfulRate: 0 });
      logOperation(action, 'Knowledge article drafted.');
    }),
    'schedule-activity': () => showModal('Schedule activity', `${field('type', 'Activity type', 'Customer review')}${selectField('companyId', 'Company', companyOptions())}${selectField('ownerId', 'Owner', userOptions())}${field('date', 'Date', currentDate, 'date')}`, (values) => {
      mockCrmData.activities.unshift({ id: nextId('act', mockCrmData.activities), type: values.type, date: `${values.date}T14:00:00Z`, ownerId: values.ownerId, related: { companyId: values.companyId }, tags: ['manual'], customFields: { channel: 'video', meetingOutcome: 'Scheduled' }, metadata: { createdFrom: 'enabled action' } });
      logOperation(action, 'Activity scheduled.');
    }),
    'create-task': () => showModal('Create task', `${field('title', 'Task title', 'Follow up on service request')}${selectField('assigneeId', 'Assignee', userOptions())}${field('dueDate', 'Due date', currentDate, 'date')}`, (values) => {
      mockCrmData.tasks.unshift({ id: nextId('tsk', mockCrmData.tasks), title: values.title, dueDate: values.dueDate, priority: 'Medium', status: 'Not started', assigneeId: values.assigneeId, related: {}, tags: ['manual'], customFields: { effortEstimateHours: 1 }, metadata: { createdByAutomation: false } });
      logOperation(action, 'Task created.');
    }),
    'create-ticket': () => showModal('Open service ticket', `${field('subject', 'Subject', 'Customer portal access request')}${selectField('requesterId', 'Requester', mockCrmData.contacts.map((contact) => `<option value="${contact.id}">${contact.name}</option>`).join(''))}${selectField('companyId', 'Company', companyOptions())}`, (values) => {
      mockCrmData.tickets.unshift({ id: nextId('tkt', mockCrmData.tickets), subject: values.subject, requesterId: values.requesterId, status: 'New', priority: 'Medium', category: 'General service', related: { companyId: values.companyId }, tags: ['manual'], customFields: { serviceLevelAgreement: '1 business day' }, metadata: { firstResponseDueAt: new Date().toISOString() } });
      logOperation(action, 'Service ticket opened.');
    }),
    'plan-shift': () => showModal('Plan SAP logistics shift', `${selectField('employeeId', 'Employee', hrmsEmployees.map((employee) => `<option value="${employee.id}">${employee.name} | ${employee.role}</option>`).join(''))}${field('plant', 'Plant', 'plt-1000')}${field('workCenter', 'Work center', 'Outbound staging')}${field('date', 'Date', currentDate, 'date')}${field('shift', 'Shift', 'Morning')}${field('assignedDocument', 'SAP document', 'dlv-80004501')}`, (values) => {
      hrmsShiftPlans.unshift({ id: nextId('shift', hrmsShiftPlans), employeeId: values.employeeId, plant: values.plant, workCenter: values.workCenter, date: values.date, shift: values.shift, assignedDocument: values.assignedDocument, status: 'Confirmed' });
      logOperation(action, 'SAP logistics shift planned.');
    }),
  };

  creators[action]?.();
};

const runAction = (action) => {
  if (!canRun(action)) {
    showToast(`${actionLabels[action]} is restricted for ${appState.role}.`);
    return;
  }

  if (action === 'export-report') return exportReport();
  if (action === 'export-csv') return exportCsv();
  if (action === 'create-delivery') return createDelivery();
  if (action === 'attach-service') {
    dealServiceMap.unshift({ dealId: mockCrmData.deals[0].id, serviceId: serviceCatalog[0].id, status: 'Attached', margin: 0.38, approval: 'Pending finance' });
    return logOperation(action, 'Service attached to active deal.');
  }
  if (action === 'approve-deal') {
    const pending = financeLedger.find((entry) => entry.status.includes('Pending')) || financeLedger[0];
    pending.status = 'Approved';
    const scope = dealServiceMap.find((item) => item.dealId === pending.dealId);
    if (scope) scope.approval = 'Approved';
    return logOperation(action, 'Deal finance approval completed.');
  }
  if (action === 'run-compliance-check') {
    databaseRules.forEach((rule) => {
      if (rule.status !== 'Enforced') rule.status = 'Monitored';
    });
    socControls.forEach((control) => {
      if (control.status !== 'Operating') control.status = 'Operating';
    });
    return logOperation(action, 'Database rules and SOC controls checked.');
  }
  if (action === 'resolve-signal') {
    const signal = monitoringSignals.find((item) => item.status !== 'Resolved') || monitoringSignals[0];
    signal.status = 'Resolved';
    return logOperation(action, `${signal.signal} resolved.`);
  }
  if (action === 'approve-leave') {
    const request = hrmsLeaveRequests.find((item) => item.status !== 'Approved') || hrmsLeaveRequests[0];
    request.status = 'Approved';
    return logOperation(action, `${getEmployee(request.employeeId)?.name ?? 'Employee'} leave approved.`);
  }
  if (action === 'renew-certification') {
    const certification = hrmsCertifications.find((item) => item.status !== 'Valid') || hrmsCertifications[0];
    certification.status = 'Valid';
    certification.expiresAt = '2027-06-30';
    return logOperation(action, `${certification.name} renewed.`);
  }
  if (action === 'review-sap-role') {
    const role = sapRoleAssignments.find((item) => item.risk === 'High' || item.risk === 'Medium') || sapRoleAssignments[0];
    role.status = 'Reviewed';
    role.risk = 'Low';
    return logOperation(action, `${role.role} reviewed for segregation of duties.`);
  }
  if (action === 'run-automation') {
    const playbook = automationPlaybooks.find((item) => item.status !== 'Live') || automationPlaybooks[0];
    playbook.status = 'Live';
    playbook.runsThisMonth += 1;
    playbook.savedHours += 1;
    return logOperation(action, `${playbook.name} ran successfully.`);
  }
  if (action === 'approve-document') {
    const document = documentVault.find((item) => item.status === 'Needs approval') || documentVault[0];
    document.status = 'Approved';
    document.updatedAt = todayIso();
    return logOperation(action, `${document.title} approved.`);
  }
  if (action === 'connect-integration') {
    const integration = integrations.find((item) => item.status !== 'Connected') || integrations[0];
    integration.status = 'Connected';
    integration.health = 'Healthy';
    return logOperation(action, `${integration.name} connected.`);
  }
  if (action === 'save-settings') return logOperation(action, 'Workspace settings saved.');

  return createRecord(action);
};

const renderers = {
  dashboard: renderDashboard,
  contacts: renderContacts,
  companies: renderCompanies,
  deals: renderDeals,
  services: renderServices,
  automation: renderAutomation,
  marketing: renderMarketing,
  billing: renderBilling,
  finance: renderFinance,
  documents: renderDocuments,
  projects: renderProjects,
  logistics: renderLogistics,
  hrms: renderHrms,
  governance: renderGovernance,
  monitoring: renderMonitoring,
  audit: renderAudit,
  knowledge: renderKnowledge,
  integrations: renderIntegrations,
  activities: renderActivities,
  tasks: renderTasks,
  tickets: renderTickets,
  reports: renderReports,
  settings: renderSettings,
};

const renderApp = () => {
  authScreen.classList.toggle('auth-screen--hidden', appState.authenticated);
  workspace.classList.toggle('workspace--hidden', !appState.authenticated);

  if (!appState.authenticated) return;

  const currentRoute = route();
  pageContent.innerHTML = renderers[currentRoute]();
  navLinks.forEach((link) => {
    const active = link.dataset.navLink === currentRoute;
    link.classList.toggle('nav-link--active', active);
    link.toggleAttribute('aria-current', active);
  });
  pageContent.focus({ preventScroll: true });
};

const authenticate = (event) => {
  event.preventDefault();
  appState.authenticated = true;
  sessionStorage.setItem('crm-authenticated', 'true');
  if (!pageTitles[window.location.hash.replace('#', '')]) window.location.hash = 'dashboard';
  renderApp();
};

document.querySelectorAll('[data-auth-submit]').forEach((button) => button.closest('form').addEventListener('submit', authenticate));
document.querySelector('[data-show-register]').addEventListener('click', () => {
  loginView.classList.add('auth-card--hidden');
  registerView.classList.remove('auth-card--hidden');
});
document.querySelector('[data-show-login]').addEventListener('click', () => {
  registerView.classList.add('auth-card--hidden');
  loginView.classList.remove('auth-card--hidden');
});
document.querySelector('[data-logout]').addEventListener('click', () => {
  appState.authenticated = false;
  sessionStorage.removeItem('crm-authenticated');
  renderApp();
});

document.addEventListener('click', (event) => {
  const actionButtonElement = event.target.closest('[data-action]');
  if (!actionButtonElement) return;
  runAction(actionButtonElement.dataset.action);
});

document.addEventListener('change', (event) => {
  if (!event.target.matches('[data-role-select]')) return;
  appState.role = event.target.value;
  sessionStorage.setItem('crm-role', appState.role);
  logOperation('save-settings', `Role changed to ${appState.role}.`);
});

window.addEventListener('hashchange', renderApp);
renderApp();
