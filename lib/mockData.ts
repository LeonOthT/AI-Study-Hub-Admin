export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'editor';
  status: 'active' | 'inactive' | 'pending';
  avatar?: string;
  joinDate: string;
  lastActive: string;
}

export interface Document {
  id: string;
  name: string;
  category: string;
  size: number;
  uploadedBy: string;
  uploadedAt: string;
  status: 'draft' | 'published' | 'archived';
}

export interface Category {
  id: string;
  name: string;
  description: string;
  docCount: number;
  color: string;
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  totalDocuments: number;
  categories: number;
}

const roles = ['admin', 'user', 'editor'] as const;
const statuses = ['active', 'inactive', 'pending'] as const;
const docStatuses = ['draft', 'published', 'archived'] as const;
const notificationTypes = ['info', 'success', 'warning', 'error'] as const;

const firstNames = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Avery', 'Quinn', 'Skyler', 'Parker', 'Sam', 'Blake', 'Drew', 'Finley', 'Reese', 'Cameron', 'Dakota', 'Sage', 'Rivers', 'Phoenix'];
const lastNames = ['Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee'];
const domains = ['example.com', 'company.com', 'corp.net', 'business.org', 'tech.io'];

const documentNames = ['Q4 Report.pdf', 'Budget 2024.xlsx', 'Strategy Plan.docx', 'API Documentation.md', 'User Manual.pdf', 'Financial Summary.xlsx', 'Quarterly Review.docx', 'Project Roadmap.pdf', 'Team Guidelines.docx', 'Data Analysis.xlsx'];

const categoryNames = ['Reports', 'Finance', 'HR', 'Technical', 'Legal', 'Marketing', 'Operations', 'Strategy'];
const categoryColors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316'];

function getRandomElement<T>(array: readonly T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function generateEmail(firstName: string, lastName: string): string {
  const domain = getRandomElement(domains);
  return `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${domain}`;
}

function getRandomDate(daysAgo: number): string {
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo));
  return date.toISOString().split('T')[0];
}

export function generateUsers(count: number = 75): User[] {
  const users: User[] = [];
  for (let i = 0; i < count; i++) {
    const firstName = getRandomElement(firstNames);
    const lastName = getRandomElement(lastNames);
    users.push({
      id: `usr_${i + 1}`,
      name: `${firstName} ${lastName}`,
      email: generateEmail(firstName, lastName),
      role: getRandomElement(roles),
      status: getRandomElement(statuses),
      joinDate: getRandomDate(365),
      lastActive: getRandomDate(30),
    });
  }
  return users;
}

export function generateDocuments(count: number = 120): Document[] {
  const documents: Document[] = [];
  for (let i = 0; i < count; i++) {
    documents.push({
      id: `doc_${i + 1}`,
      name: getRandomElement(documentNames),
      category: getRandomElement(categoryNames),
      size: Math.floor(Math.random() * 5000) + 100,
      uploadedBy: `${getRandomElement(firstNames)} ${getRandomElement(lastNames)}`,
      uploadedAt: getRandomDate(180),
      status: getRandomElement(docStatuses),
    });
  }
  return documents;
}

export function generateCategories(): Category[] {
  return categoryNames.map((name, index) => ({
    id: `cat_${index + 1}`,
    name,
    description: `${name} related documents and files`,
    docCount: Math.floor(Math.random() * 50) + 5,
    color: categoryColors[index],
  }));
}

export function generateNotifications(count: number = 8): Notification[] {
  const notifications: Notification[] = [];
  const titles = [
    'New user registered',
    'Document uploaded',
    'System update completed',
    'Security alert',
    'Backup completed',
    'Report generated',
    'Permission updated',
    'Account verified',
  ];
  const messages = [
    'A new member joined the platform',
    'New document has been added to Reports',
    'System maintenance completed successfully',
    'Unusual login activity detected',
    'Daily backup has been completed',
    'Monthly report is ready for review',
    'User permissions have been updated',
    'Your account has been verified',
  ];

  for (let i = 0; i < count; i++) {
    notifications.push({
      id: `notif_${i + 1}`,
      type: getRandomElement(notificationTypes),
      title: titles[i % titles.length],
      message: messages[i % messages.length],
      timestamp: new Date(Date.now() - i * 3600000).toISOString(),
      read: Math.random() > 0.3,
    });
  }
  return notifications;
}

export function generateRegistrationTrend(): Array<{ month: string; users: number }> {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months.map((month) => ({
    month,
    users: Math.floor(Math.random() * 200) + 50,
  }));
}

export function generateUploadTrend(): Array<{ month: string; documents: number }> {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months.map((month) => ({
    month,
    documents: Math.floor(Math.random() * 300) + 100,
  }));
}

export function generateRoleDistribution(): Array<{ name: string; value: number }> {
  return [
    { name: 'Admin', value: 5 },
    { name: 'Editor', value: 15 },
    { name: 'User', value: 55 },
  ];
}

export function generateStatusDistribution(): Array<{ name: string; value: number }> {
  return [
    { name: 'Active', value: 60 },
    { name: 'Inactive', value: 25 },
    { name: 'Pending', value: 15 },
  ];
}
