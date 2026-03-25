export type EmployeeStatus = "Active" | "Inactive" | "On Leave";

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: EmployeeStatus;
  avatarUrl: string;
  joinDate: string;
}

export const DEPARTMENTS = ["Engineering", "Design", "HR", "Sales", "Marketing", "Product"];
export const ROLES = [
  "Senior Engineer", "Product Manager", "HR Director", "Sales Rep", 
  "Marketing Specialist", "Frontend Developer", "Backend Developer", 
  "UI/UX Designer", "Account Executive", "Recruiter"
];

// Initialize mock data
export let MOCK_EMPLOYEES: Employee[] = [
  { id: "E001", name: "Sarah Chen", email: "sarah.c@example.com", role: "Senior Engineer", department: "Engineering", status: "Active", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah", joinDate: "2021-03-15" },
  { id: "E002", name: "Marcus Johnson", email: "marcus.j@example.com", role: "Product Manager", department: "Product", status: "Active", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus", joinDate: "2020-11-01" },
  { id: "E003", name: "Priya Patel", email: "priya.p@example.com", role: "HR Director", department: "HR", status: "Active", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya", joinDate: "2019-06-22" },
  { id: "E004", name: "David Kim", email: "david.k@example.com", role: "Sales Rep", department: "Sales", status: "Inactive", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=David", joinDate: "2022-01-10" },
  { id: "E005", name: "Emma Wilson", email: "emma.w@example.com", role: "Marketing Specialist", department: "Marketing", status: "On Leave", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma", joinDate: "2022-08-05" },
  { id: "E006", name: "James Rodriguez", email: "james.r@example.com", role: "Frontend Developer", department: "Engineering", status: "Active", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=James", joinDate: "2023-02-14" },
  { id: "E007", name: "Aisha Gupta", email: "aisha.g@example.com", role: "UI/UX Designer", department: "Design", status: "Active", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aisha", joinDate: "2021-09-30" },
  { id: "E008", name: "Michael Chang", email: "michael.c@example.com", role: "Backend Developer", department: "Engineering", status: "On Leave", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael", joinDate: "2022-05-18" },
  { id: "E009", name: "Olivia Martinez", email: "olivia.m@example.com", role: "Account Executive", department: "Sales", status: "Active", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Olivia", joinDate: "2020-04-12" },
  { id: "E010", name: "William Taylor", email: "william.t@example.com", role: "Recruiter", department: "HR", status: "Active", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=William", joinDate: "2021-11-25" },
  { id: "E011", name: "Sophia Lee", email: "sophia.l@example.com", role: "Senior Engineer", department: "Engineering", status: "Active", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia", joinDate: "2018-08-08" },
  { id: "E012", name: "Daniel Brown", email: "daniel.b@example.com", role: "Sales Rep", department: "Sales", status: "Inactive", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Daniel", joinDate: "2023-01-20" },
  { id: "E013", name: "Isabella Davis", email: "isabella.d@example.com", role: "Marketing Specialist", department: "Marketing", status: "Active", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Isabella", joinDate: "2022-10-03" },
  { id: "E014", name: "Alexander White", email: "alex.w@example.com", role: "Frontend Developer", department: "Engineering", status: "Active", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alexander", joinDate: "2021-07-15" },
  { id: "E015", name: "Mia Thompson", email: "mia.t@example.com", role: "UI/UX Designer", department: "Design", status: "On Leave", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mia", joinDate: "2020-12-05" },
];

export const MOCK_PERFORMANCE_TRENDS = [
  { month: 'Jan', score: 3.8 },
  { month: 'Feb', score: 3.9 },
  { month: 'Mar', score: 4.1 },
  { month: 'Apr', score: 4.0 },
  { month: 'May', score: 4.3 },
  { month: 'Jun', score: 4.5 },
];

export const MOCK_ATTENDANCE = [
  { department: 'Engineering', rate: 98 },
  { department: 'Design', rate: 95 },
  { department: 'HR', rate: 99 },
  { department: 'Sales', rate: 92 },
  { department: 'Marketing', rate: 96 },
];

export interface SkillProfile {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  matchPercentage: number;
  currentSkills: string[];
  missingSkills: string[];
  recommendedTraining: string;
}

export const MOCK_SKILLS: SkillProfile[] = [
  { id: "E001", name: "Sarah Chen", role: "Senior Engineer", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah", matchPercentage: 92, currentSkills: ["React", "Node.js", "System Design", "AWS"], missingSkills: ["GraphQL"], recommendedTraining: "Advanced GraphQL APIs" },
  { id: "E006", name: "James Rodriguez", role: "Frontend Developer", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=James", matchPercentage: 75, currentSkills: ["React", "CSS", "TypeScript"], missingSkills: ["Next.js", "Testing"], recommendedTraining: "Next.js Masterclass" },
  { id: "E007", name: "Aisha Gupta", role: "UI/UX Designer", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aisha", matchPercentage: 88, currentSkills: ["Figma", "User Research", "Prototyping"], missingSkills: ["Framer"], recommendedTraining: "Framer Animation Basics" },
  { id: "E002", name: "Marcus Johnson", role: "Product Manager", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus", matchPercentage: 82, currentSkills: ["Agile", "Roadmapping", "Jira"], missingSkills: ["Data Analytics"], recommendedTraining: "SQL for Product Managers" },
  { id: "E005", name: "Emma Wilson", role: "Marketing Specialist", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma", matchPercentage: 65, currentSkills: ["SEO", "Content Writing"], missingSkills: ["Google Ads", "Analytics"], recommendedTraining: "Google Ads Certification" },
  { id: "E010", name: "William Taylor", role: "Recruiter", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=William", matchPercentage: 95, currentSkills: ["Sourcing", "Interviewing", "Workday"], missingSkills: ["Employer Branding"], recommendedTraining: "Employer Branding Strategies" },
];
