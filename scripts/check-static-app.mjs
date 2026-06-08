import { readFileSync, statSync } from 'node:fs';

const requiredFiles = ['index.html', 'src/styles.css', 'src/mock-data.js', 'src/app.js', 'scripts/sap_logistics_demo.py'];

const requiredDataTokens = [
  'Contact',
  'Company',
  'Deal',
  'Activity',
  'Task',
  'Ticket',
  'tags',
  'customFields',
  'metadata',
  'industryProfiles',
  'sapLogisticsModules',
  'logistics',
  'Material',
  'PurchaseOrder',
  'Delivery',
];

const requiredLabels = [
  'Dashboard',
  'Contacts',
  'Companies',
  'Deals',
  'Logistics',
  'Activities',
  'Tasks',
  'Tickets',
  'Reports',
  'Settings',
  'Total contacts',
  'Active companies/accounts',
  'Open deals/opportunities',
  'Pending tasks',
  'Upcoming activities',
  'Open support/service tickets',
  'Pipeline value by stage',
  'SAP-style operations',
  'Logistics handling and ERP functions',
  'Material availability and replenishment',
  'New leads over time',
  'Task completion rate',
  'Activity timeline',
  'Acme Corp',
  'Northstar Ltd',
  'Global Services',
];

for (const file of requiredFiles) {
  statSync(file);
}

const html = readFileSync('index.html', 'utf8');
const css = readFileSync('src/styles.css', 'utf8');
const mockData = readFileSync('src/mock-data.js', 'utf8');
const logisticsScript = readFileSync('scripts/sap_logistics_demo.py', 'utf8');

for (const label of requiredLabels) {
  if (!html.includes(label)) {
    throw new Error(`Missing navigation label: ${label}`);
  }
}

for (const token of requiredDataTokens) {
  if (!mockData.includes(token)) {
    throw new Error(`Missing mock data structure token: ${token}`);
  }
}

for (const token of ['--color-primary', '--space-4', '--font-family-base', '@media (max-width: 1100px)', '@media (max-width: 760px)', 'sap-module-grid', 'logistics-card-grid']) {
  if (!css.includes(token)) {
    throw new Error(`Missing theme or responsive token: ${token}`);
  }
}

for (const token of ['run_atp', 'run_mrp', 'summarize_receipts', 'summarize_deliveries']) {
  if (!logisticsScript.includes(token)) {
    throw new Error(`Missing logistics script function: ${token}`);
  }
}

console.log('Static CRM mock-up structure looks complete.');
