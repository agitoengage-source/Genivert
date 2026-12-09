export type PageRoute = 
  | 'home'
  | 'about'
  | 'solutions'
  | 'solaris'
  | 'industries'
  | 'projects'
  | 'current-contracts'
  | 'institutional-experience'
  | 'engineering-capabilities'
  | 'project-detail'
  | 'projects-admin'
  | 'bamutakudde'
  | 'hsqe'
  | 'resources'
  | 'contact';

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: 'electrical' | 'generators' | 'ups' | 'smart-energy' | 'ict' | 'voltage';
  iconName: string;
  features: string[];
  specs?: string[];
  applications: string[];
  image: string;
}

export interface SolarisSolution {
  id: string;
  title: string;
  tagline: string;
  description: string;
  benefits: string[];
  technicalHighlights: string[];
  targetFacilities: string[];
  icon: string;
  image: string;
}

export interface SolarisPillar {
  id: 'village' | 'education' | 'hospitality' | 'petroleum' | 'industrial';
  number: string;
  code: string;
  sectorLabel: string;
  title: string;
  subtitle: string;
  overview: string;
  focusAreas: string[];
  image: string;
  imageAlt: string;
  accentHex: string;
  assessmentSector: string;
  storyRoute?: PageRoute;
  storyLabel?: string;
}

export interface IndustrySector {
  id: string;
  title: string;
  subtitle: string;
  targetClients: string[];
  keyChallenges: string[];
  recommendedSolutions: string[];
  caseStudyHighlight?: {
    title: string;
    impact: string;
  };
  image: string;
  icon: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  clientCategory: string;
  location: string;
  year: string;
  date?: string;
  capacity: string;
  summary: string;
  challenge: string;
  solutionProvided: string;
  results: string[];
  tags: string[];
  image: string;
  featured?: boolean;
  storyRoute?: PageRoute;
  ctaLabel?: string;
}

export interface ResourceDocument {
  id: string;
  title: string;
  category: 'Profile' | 'Brochure' | 'Guide' | 'Whitepaper' | 'Technical';
  fileSize: string;
  description: string;
  pages: number;
  featured?: boolean;
}

export interface SolarAssessmentInput {
  institutionName: string;
  contactPerson: string;
  email: string;
  phone: string;
  location: string;
  facilityType: string;
  monthlyGridBillUGX: number;
  monthlyGeneratorFuelUGX: number;
  averageOutageHoursDaily: number;
  primaryEnergyGoal: 'cost-reduction' | 'zero-outage' | 'sustainability' | 'all';
  hasExistingGenerator: boolean;
  generatorKVA?: number;
}

export interface AssessmentResult {
  recommendedSolarKW: number;
  recommendedBatteryKWh: number;
  estimatedAnnualSavingsUGX: number;
  estimatedPaybackYears: number;
  co2OffsetTonsPerYear: number;
  feasibilityScore: number;
  readinessCategory: 'High Solar Potential' | 'Optimal Hybrid Candidate' | 'Custom Infrastructure Upgrade Needed';
}

export type ContractStatus =
  | 'Requires Execution & Service Confirmation'
  | 'Commencement & Execution Verification Pending'
  | 'Withheld — Provider Verification Required'
  | 'Confirmed Active'
  | 'Documented Institutional Engagement'
  | 'Completed — Moved to Experience'
  | 'On Hold';

export type ProjectSectionCategory =
  | 'current-contract'
  | 'institutional-experience'
  | 'completed-project';

export interface ContractExtension {
  id: string;
  reference: string;
  extensionType: 'Renewal' | 'Addendum' | 'Scope Variation';
  startDate: string;
  endDate: string;
  verificationStatus: 'Confirmed' | 'Pending Verification' | 'Withheld — Discrepancy Unresolved';
  notes: string;
}

export interface ApprovedPhotoAsset {
  id: string;
  src: string;
  caption: string;
  alt: string;
}

export type VisualPlateTheme =
  | 'cold-chain'
  | 'hvac-ecu'
  | 'biomedical-theatre'
  | 'lab-ophthalmology'
  | 'generator-power'
  | 'laundry-systems'
  | 'solar-microgrid';

export interface InstitutionalProjectRecord {
  id: string;
  slug: string;
  sectionCategory: ProjectSectionCategory;
  clientInstitution: string;
  location: string;
  title: string;
  engineeringDiscipline: string;
  contractReference: string;
  referenceDisclosedPublicly: boolean;
  verifiedCommencementDate: string;
  verifiedEndDate?: string;
  verifiedContractPeriod: string;
  status: ContractStatus;
  published: boolean;
  requiresProviderResolution?: boolean;
  visualTheme: VisualPlateTheme;
  approvedPhotos: ApprovedPhotoAsset[];
  // Required 9-section detail view & concise summary fields
  briefScope: string;
  projectOverview: string;
  backgroundAndContext: string;
  scopeOfServices: string[];
  technicalResponsibilities: string[];
  maintenanceApproach: string[];
  capabilitiesDemonstrated: string[];
  extensions: ContractExtension[];
  linkedExperienceOrder?: number;
  updatedAt: string;
}

export interface AdminEvidenceRecord {
  id: string;
  projectId: string;
  clientInstitution: string;
  contractTitle: string;
  contractReference: string;
  agreementType: 'Contract Agreement' | 'Framework Contract' | 'Addendum' | 'Completion Certificate' | 'Service Report';
  confidentialContractAmountUGX: string;
  documentDateRecorded: string;
  signatoryVerificationNote: string;
  discrepancyFlag?: string;
  discrepancyResolved?: boolean;
  internalComplianceNotes: string;
  sourceArchiveReference: string;
  serviceReportLogCount: number;
  completionCertificateStatus: 'On File' | 'In Progress' | 'Not Applicable (Ongoing/Pending)';
}

export interface ProjectsRegistryState {
  disciplines: string[];
  projects: InstitutionalProjectRecord[];
  evidenceRegister: AdminEvidenceRecord[];
}

