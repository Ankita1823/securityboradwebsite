// Severity levels for vulnerabilities
export type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

// Scan status states
export type ScanStatus = 'COMPLETED' | 'SCHEDULED' | 'FAILED' | 'IN_PROGRESS';

// Step status in scan process
export type StepStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED';

// Scan step type
export type ScanStepType = 'Spidering' | 'Mapping' | 'Testing' | 'Validating' | 'Reporting';

// Vulnerability severity counts
export interface VulnerabilityCounts {
  critical: number;
  high: number;
  medium: number;
  low: number;
}

// Main Scan interface
export interface Scan {
  id: string | number;
  name: string;
  type: string;
  status: ScanStatus;
  progress: number;
  vulnerabilities: VulnerabilityCounts;
  lastScan: string; // ISO timestamp
  createdAt?: string;
  updatedAt?: string;
}

// Vulnerability Finding
export interface Finding {
  id: string | number;
  scanId: string | number;
  severity: Severity;
  timestamp: string; // ISO timestamp
  title: string;
  endpoint: string;
  description: string;
}

// Console log entry
export interface LogEntry {
  id: string | number;
  scanId: string | number;
  timestamp: string; // ISO timestamp
  message: string;
  type?: 'info' | 'warning' | 'error' | 'success';
  highlights?: Array<{
    text: string;
    color: 'teal' | 'orange' | 'red' | 'gray';
  }>;
}

// Scan step with progress
export interface ScanStep {
  id: string | number;
  scanId: string | number;
  type: ScanStepType;
  status: StepStatus;
  startTime?: string;
  endTime?: string;
  progress: number;
}

// User profile
export interface UserProfile {
  id: string | number;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  avatar?: string;
}

// Dashboard metadata
export interface DashboardMetadata {
  org: string;
  owner: string;
  totalScans: number;
  scheduled: number;
  rescans: number;
  failedScans: number;
  lastUpdate: string;
}

// Status bar metrics
export interface StatusBarMetrics {
  subAgents: number;
  parallelExecutions: number;
  operations: number;
  severityCounts: VulnerabilityCounts;
}
