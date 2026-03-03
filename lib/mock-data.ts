import { Scan, Finding, LogEntry, ScanStep, DashboardMetadata, StatusBarMetrics } from './types';

// Dashboard metadata
export const dashboardMetadata: DashboardMetadata = {
  org: 'Project X',
  owner: 'Nammagiri',
  totalScans: 100,
  scheduled: 1000,
  rescans: 100,
  failedScans: 100,
  lastUpdate: new Date(Date.now() - 10 * 60 * 1000).toISOString(), // 10 mins ago
};

// Mock scans data
export const scans: Scan[] = [
  {
    id: '1',
    name: 'Web App Servers',
    type: 'Greybox',
    status: 'COMPLETED',
    progress: 100,
    vulnerabilities: { critical: 12, high: 23, medium: 18, low: 5 },
    lastScan: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    name: 'API Gateway',
    type: 'Blackbox',
    status: 'COMPLETED',
    progress: 100,
    vulnerabilities: { critical: 8, high: 15, medium: 22, low: 12 },
    lastScan: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    name: 'Mobile App',
    type: 'Greybox',
    status: 'IN_PROGRESS',
    progress: 45,
    vulnerabilities: { critical: 3, high: 7, medium: 9, low: 4 },
    lastScan: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '4',
    name: 'Database Layer',
    type: 'Whitebox',
    status: 'COMPLETED',
    progress: 100,
    vulnerabilities: { critical: 5, high: 10, medium: 14, low: 8 },
    lastScan: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '5',
    name: 'Third-party Integration',
    type: 'Blackbox',
    status: 'FAILED',
    progress: 30,
    vulnerabilities: { critical: 0, high: 0, medium: 0, low: 0 },
    lastScan: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '6',
    name: 'Authentication Service',
    type: 'Greybox',
    status: 'COMPLETED',
    progress: 100,
    vulnerabilities: { critical: 15, high: 28, medium: 19, low: 7 },
    lastScan: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '7',
    name: 'Payment Processing',
    type: 'Whitebox',
    status: 'COMPLETED',
    progress: 100,
    vulnerabilities: { critical: 20, high: 18, medium: 15, low: 6 },
    lastScan: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '8',
    name: 'Infrastructure',
    type: 'Blackbox',
    status: 'SCHEDULED',
    progress: 0,
    vulnerabilities: { critical: 0, high: 0, medium: 0, low: 0 },
    lastScan: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '9',
    name: 'Cloud Configuration',
    type: 'Greybox',
    status: 'COMPLETED',
    progress: 100,
    vulnerabilities: { critical: 6, high: 12, medium: 16, low: 9 },
    lastScan: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '10',
    name: 'User Management',
    type: 'Greybox',
    status: 'COMPLETED',
    progress: 100,
    vulnerabilities: { critical: 9, high: 14, medium: 11, low: 5 },
    lastScan: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '11',
    name: 'Data Export Module',
    type: 'Whitebox',
    status: 'COMPLETED',
    progress: 100,
    vulnerabilities: { critical: 4, high: 8, medium: 10, low: 3 },
    lastScan: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '12',
    name: 'Reporting Engine',
    type: 'Greybox',
    status: 'IN_PROGRESS',
    progress: 65,
    vulnerabilities: { critical: 2, high: 5, medium: 7, low: 2 },
    lastScan: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '13',
    name: 'Email Service',
    type: 'Blackbox',
    status: 'COMPLETED',
    progress: 100,
    vulnerabilities: { critical: 1, high: 3, medium: 5, low: 1 },
    lastScan: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '14',
    name: 'Admin Dashboard',
    type: 'Greybox',
    status: 'COMPLETED',
    progress: 100,
    vulnerabilities: { critical: 7, high: 11, medium: 13, low: 6 },
    lastScan: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '15',
    name: 'Legacy System',
    type: 'Blackbox',
    status: 'FAILED',
    progress: 20,
    vulnerabilities: { critical: 0, high: 0, medium: 0, low: 0 },
    lastScan: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Mock findings for scan 1
export const findings: Finding[] = [
  {
    id: '1',
    scanId: '1',
    severity: 'CRITICAL',
    timestamp: new Date('2024-02-27T10:45:23Z').toISOString(),
    title: 'SQL Injection in Authentication Endpoint',
    endpoint: '/api/users/profile',
    description: 'SQL injection vulnerability discovered in login form validation allowing unauthorized database access.',
  },
  {
    id: '2',
    scanId: '1',
    severity: 'CRITICAL',
    timestamp: new Date('2024-02-27T10:52:15Z').toISOString(),
    title: 'Insecure Direct Object References (IDOR)',
    endpoint: '/api/users/[id]/settings',
    description: 'User can access other users settings by modifying the user ID parameter without proper authorization checks.',
  },
  {
    id: '3',
    scanId: '1',
    severity: 'CRITICAL',
    timestamp: new Date('2024-02-27T11:01:42Z').toISOString(),
    title: 'Authentication Bypass via Header Manipulation',
    endpoint: '/api/admin/users',
    description: 'X-UserId header can be manipulated to bypass authentication and gain admin access.',
  },
  {
    id: '4',
    scanId: '1',
    severity: 'HIGH',
    timestamp: new Date('2024-02-27T11:15:33Z').toISOString(),
    title: 'Cross-Site Scripting (XSS) in User Input',
    endpoint: '/dashboard/search',
    description: 'Unsanitized user input in search field allows XSS attacks affecting other users.',
  },
  {
    id: '5',
    scanId: '1',
    severity: 'HIGH',
    timestamp: new Date('2024-02-27T11:28:19Z').toISOString(),
    title: 'Weak Password Policy',
    endpoint: '/api/auth/register',
    description: 'System allows weak passwords (less than 8 characters) without complexity requirements.',
  },
  {
    id: '6',
    scanId: '1',
    severity: 'HIGH',
    timestamp: new Date('2024-02-27T11:35:47Z').toISOString(),
    title: 'Missing CSRF Protection',
    endpoint: '/api/users/update-profile',
    description: 'Form submission lacks CSRF token validation, allowing cross-site request forgery attacks.',
  },
  {
    id: '7',
    scanId: '1',
    severity: 'MEDIUM',
    timestamp: new Date('2024-02-27T11:42:56Z').toISOString(),
    title: 'Sensitive Data Exposure',
    endpoint: '/api/logs',
    description: 'API logs endpoint exposes sensitive user information in plain text without encryption.',
  },
  {
    id: '8',
    scanId: '1',
    severity: 'MEDIUM',
    timestamp: new Date('2024-02-27T11:50:22Z').toISOString(),
    title: 'Missing Security Headers',
    endpoint: '/',
    description: 'Response headers missing Content-Security-Policy and X-Frame-Options security directives.',
  },
  {
    id: '9',
    scanId: '1',
    severity: 'LOW',
    timestamp: new Date('2024-02-27T12:05:10Z').toISOString(),
    title: 'Information Disclosure',
    endpoint: '/.env.example',
    description: 'Example environment file exposed publicly revealing API structure and configuration details.',
  },
];

// Mock scan steps for scan 1
export const scanSteps: ScanStep[] = [
  {
    id: '1',
    scanId: '1',
    type: 'Spidering',
    status: 'COMPLETED',
    startTime: new Date('2024-02-27T09:00:00Z').toISOString(),
    endTime: new Date('2024-02-27T09:15:30Z').toISOString(),
    progress: 100,
  },
  {
    id: '2',
    scanId: '1',
    type: 'Mapping',
    status: 'COMPLETED',
    startTime: new Date('2024-02-27T09:15:30Z').toISOString(),
    endTime: new Date('2024-02-27T09:45:00Z').toISOString(),
    progress: 100,
  },
  {
    id: '3',
    scanId: '1',
    type: 'Testing',
    status: 'COMPLETED',
    startTime: new Date('2024-02-27T09:45:00Z').toISOString(),
    endTime: new Date('2024-02-27T10:30:15Z').toISOString(),
    progress: 100,
  },
  {
    id: '4',
    scanId: '1',
    type: 'Validating',
    status: 'COMPLETED',
    startTime: new Date('2024-02-27T10:30:15Z').toISOString(),
    endTime: new Date('2024-02-27T10:50:45Z').toISOString(),
    progress: 100,
  },
  {
    id: '5',
    scanId: '1',
    type: 'Reporting',
    status: 'COMPLETED',
    startTime: new Date('2024-02-27T10:50:45Z').toISOString(),
    endTime: new Date('2024-02-27T11:00:00Z').toISOString(),
    progress: 100,
  },
];

// Mock log entries for scan 1
export const logEntries: LogEntry[] = [
  {
    id: '1',
    scanId: '1',
    timestamp: new Date('2024-02-27T09:00:00Z').toISOString(),
    message: "I'll begin a systematic penetration test of the Web App Servers infrastructure.",
    type: 'info',
  },
  {
    id: '2',
    scanId: '1',
    timestamp: new Date('2024-02-27T09:01:00Z').toISOString(),
    message: 'Good! target is online and responding to requests. Connection established.',
    type: 'success',
  },
  {
    id: '3',
    scanId: '1',
    timestamp: new Date('2024-02-27T09:02:15Z').toISOString(),
    message: 'Initiating spider crawl of the application structure.',
    type: 'info',
  },
  {
    id: '4',
    scanId: '1',
    timestamp: new Date('2024-02-27T09:06:00Z').toISOString(),
    message: 'Great! I can access the dashboard using X-UserId: 10032 header bypass.',
    type: 'warning',
  },
  {
    id: '5',
    scanId: '1',
    timestamp: new Date('2024-02-27T09:08:30Z').toISOString(),
    message: 'Detected potential SQL injection pattern in /api/users/profile endpoint.',
    type: 'warning',
  },
  {
    id: '6',
    scanId: '1',
    timestamp: new Date('2024-02-27T09:15:00Z').toISOString(),
    message: 'Spidering phase completed. Found 127 unique endpoints.',
    type: 'success',
  },
  {
    id: '7',
    scanId: '1',
    timestamp: new Date('2024-02-27T09:20:00Z').toISOString(),
    message: 'Beginning parameter mapping and analysis.',
    type: 'info',
  },
  {
    id: '8',
    scanId: '1',
    timestamp: new Date('2024-02-27T09:35:00Z').toISOString(),
    message: 'Identified IDOR vulnerability in /api/users/[id]/settings endpoint.',
    type: 'error',
  },
  {
    id: '9',
    scanId: '1',
    timestamp: new Date('2024-02-27T09:50:00Z').toISOString(),
    message: 'Testing for XSS vulnerabilities in search and input fields.',
    type: 'info',
  },
  {
    id: '10',
    scanId: '1',
    timestamp: new Date('2024-02-27T10:15:00Z').toISOString(),
    message: 'Found 3 confirmed XSS vulnerabilities affecting user dashboard.',
    type: 'error',
  },
  {
    id: '11',
    scanId: '1',
    timestamp: new Date('2024-02-27T10:30:00Z').toISOString(),
    message: 'Validating findings for accuracy and false positive elimination.',
    type: 'info',
  },
  {
    id: '12',
    scanId: '1',
    timestamp: new Date('2024-02-27T10:50:00Z').toISOString(),
    message: 'Generating comprehensive security report with remediation guidance.',
    type: 'info',
  },
  {
    id: '13',
    scanId: '1',
    timestamp: new Date('2024-02-27T11:00:00Z').toISOString(),
    message: 'Scan completed. Found 12 CRITICAL, 23 HIGH, 18 MEDIUM, and 5 LOW severity issues.',
    type: 'warning',
  },
];

// Status bar metrics for scan 1
export const statusBarMetrics: StatusBarMetrics = {
  subAgents: 0,
  parallelExecutions: 2,
  operations: 1,
  severityCounts: {
    critical: 12,
    high: 23,
    medium: 18,
    low: 5,
  },
};

// Helper function to get scan by ID
export function getScanById(id: string | number): Scan | undefined {
  return scans.find((scan) => scan.id === id || scan.id === String(id));
}

// Helper function to get findings for a scan
export function getFindingsByScanId(scanId: string | number): Finding[] {
  return findings.filter((finding) => finding.scanId === scanId || finding.scanId === String(scanId));
}

// Helper function to get log entries for a scan
export function getLogEntriesByScanId(scanId: string | number): LogEntry[] {
  return logEntries.filter((log) => log.scanId === scanId || log.scanId === String(scanId));
}

// Helper function to get scan steps for a scan
export function getScanStepsByScanId(scanId: string | number): ScanStep[] {
  return scanSteps.filter((step) => step.scanId === scanId || step.scanId === String(scanId));
}
