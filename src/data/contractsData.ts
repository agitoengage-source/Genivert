import {
  AdminEvidenceRecord,
  InstitutionalProjectRecord,
  ProjectsRegistryState
} from '../types';

export const INITIAL_ENGINEERING_DISCIPLINES: string[] = [
  'Cold-Chain Equipment Maintenance',
  'Commercial & Clinical HVAC Maintenance',
  'Biomedical & Surgical Equipment Maintenance',
  'Laboratory & Ophthalmology Equipment Maintenance',
  'Power Generation & Standby Generator Servicing',
  'Institutional Laundry Equipment Preventive Maintenance',
  'Solar Hybrid & Energy Infrastructure'
];

export const INITIAL_INSTITUTIONAL_PROJECTS: InstitutionalProjectRecord[] = [
  // =========================================================================
  // 1. CURRENT CONTRACTS (Verification-Required Status — Never auto-labelled CURRENT)
  // =========================================================================
  {
    id: 'cc-butabika-cold-chain',
    slug: 'butabika-hospital-cold-chain-equipment-maintenance',
    sectionCategory: 'current-contract',
    clientInstitution: 'Butabika National Referral Mental Hospital',
    location: 'Kampala, Uganda',
    title: 'Servicing and Maintenance of Cold Chain Equipment',
    engineeringDiscipline: 'Cold-Chain Equipment Maintenance',
    contractReference: 'BH/NCONS/25-26/00205',
    referenceDisclosedPublicly: true,
    verifiedCommencementDate: 'Pending written operational confirmation (Agreement executed 3 August)',
    verifiedEndDate: 'Pending final operational schedule alignment',
    verifiedContractPeriod: '12 months, renewable',
    status: 'Requires Execution & Service Confirmation',
    published: true,
    visualTheme: 'cold-chain',
    approvedPhotos: [],
    briefScope:
      'Scheduled preventive servicing, fault diagnostics, refrigeration performance verification, and corrective maintenance for hospital cold-chain equipment.',
    projectOverview:
      'Genivert Systems Limited was engaged under contract reference BH/NCONS/25-26/00205 to undertake servicing and maintenance of cold-chain equipment for Butabika National Referral Mental Hospital over a 12-month renewable period. Current public publication notes that execution and service status confirmation is pending administrative sign-off.',
    backgroundAndContext:
      'National referral healthcare facilities depend on stable temperature-controlled cold-chain storage to protect pharmaceuticals, vaccines, reagents, and clinical supplies. Preventive refrigeration maintenance reduces thermal excursions and unexpected compressor or control failures.',
    scopeOfServices: [
      'Scheduled preventive maintenance and inspection of institutional cold-chain refrigeration equipment',
      'Condenser, evaporator, thermostat, and temperature-control calibration checks',
      'Refrigerant circuit integrity inspection, leak testing, and electrical protection verification',
      'Fault troubleshooting and corrective maintenance intervention upon service request'
    ],
    technicalResponsibilities: [
      'Execute planned refrigeration inspection routines in coordination with hospital estates and biomedical staff',
      'Verify electrical supply stability, compressor current draw, and alarm telemetry accuracy',
      'Issue structured service and inspection reports documenting equipment operating condition'
    ],
    maintenanceApproach: [
      'Preventive checklist-driven inspections aligned with manufacturer temperature specifications',
      'Strict HSQE and clinical environment Lock-Out/Tag-Out (LOTO) electrical safety controls',
      'Traceable temperature calibration and component replacement logging'
    ],
    capabilitiesDemonstrated: [
      'Hospital Cold-Chain Equipment Servicing',
      'Precision Refrigeration Diagnostics',
      'Preventive Maintenance Scheduling & Reporting',
      'Electrical Control & Protection Verification'
    ],
    extensions: [],
    updatedAt: '2026-08-03'
  },
  {
    id: 'cc-mulago-lower-ecu-hvac',
    slug: 'mulago-hospital-lower-mulago-ecu-air-conditioning',
    sectionCategory: 'current-contract',
    clientInstitution: 'Mulago National Referral Hospital',
    location: 'Lower Mulago, Kampala, Uganda',
    title: 'Improvement of Air-Conditioning Status in Environmentally Controlled Units in Lower Mulago',
    engineeringDiscipline: 'Commercial & Clinical HVAC Maintenance',
    contractReference: 'MHC/SRVS/25-26/00068',
    referenceDisclosedPublicly: true,
    verifiedCommencementDate: 'Commencement date under verification',
    verifiedEndDate: 'Pending final completion schedule confirmation',
    verifiedContractPeriod: 'Pending verified contract period disclosure',
    status: 'Commencement & Execution Verification Pending',
    published: true,
    visualTheme: 'hvac-ecu',
    approvedPhotos: [],
    briefScope:
      'Technical assessment, remedial HVAC engineering works, airflow and cooling restoration, and reliability improvement for environmentally controlled units at Lower Mulago.',
    projectOverview:
      'Under reference MHC/SRVS/25-26/00068 for Mulago National Referral Hospital, Genivert Systems Limited is contracted to improve air-conditioning status across designated environmentally controlled clinical units in Lower Mulago. Written verification of operational commencement and current execution status is in progress.',
    backgroundAndContext:
      'Environmentally controlled clinical areas within national referral hospitals require consistent thermal regulation, stable humidity control, clean airflow distribution, and dependable electrical switching to sustain sterile and sensitive care operations.',
    scopeOfServices: [
      'Technical condition diagnostics across existing air-conditioning systems serving Lower Mulago environmentally controlled units',
      'Remedial mechanical and electrical HVAC servicing, restoration, and component replacement',
      'Controls, safety cut-outs, drainage, and airflow balancing verification',
      'Functional commissioning checks and handover service documentation'
    ],
    technicalResponsibilities: [
      'Coordinate invasive HVAC works strictly with hospital clinical and estates management teams',
      'Restore nominal cooling capacity and control stability within designated zones',
      'Verify circuit protection, starter switchgear, and mechanical mounting integrity'
    ],
    maintenanceApproach: [
      'Hospital-grade contamination control and minimal clinical disruption scheduling',
      'Systematic sub-assembly testing covering compressors, fans, controls, and electrical feeds',
      'Verified operational testing prior to departmental sign-off'
    ],
    capabilitiesDemonstrated: [
      'Commercial & Clinical HVAC Maintenance',
      'Environmentally Controlled Unit Conditioning',
      'Hospital Electro-Mechanical Integration',
      'HSQE Clinical Facility Compliance'
    ],
    extensions: [],
    updatedAt: '2026-02-09'
  },
  {
    id: 'cc-mulago-theatre-addendum-hold',
    slug: 'mulago-hospital-theatre-equipment-addendum-verification-hold',
    sectionCategory: 'current-contract',
    clientInstitution: 'Mulago National Referral Hospital',
    location: 'Kampala, Uganda',
    title: 'Maintenance Service of Theatre Equipment (Addendum No. 1 — Provider Verification Hold)',
    engineeringDiscipline: 'Biomedical & Surgical Equipment Maintenance',
    contractReference: 'MHC/SRVCS/23-24/00083 (Addendum Ref: MHC/SRVS/23-24/00083)',
    referenceDisclosedPublicly: false,
    verifiedCommencementDate: 'Withheld pending provider-name discrepancy resolution',
    verifiedEndDate: 'Recorded extension reference: 13 May 2028 (Unconfirmed)',
    verifiedContractPeriod: 'Extension record under formal review',
    status: 'Withheld — Provider Verification Required',
    published: false,
    requiresProviderResolution: true,
    visualTheme: 'biomedical-theatre',
    approvedPhotos: [],
    briefScope:
      'Withheld from public display pending formal resolution of provider-name inconsistency between the addendum cover/signatory block and body text.',
    projectOverview:
      'This internal compliance placeholder tracks Addendum No. 1 referencing MHC/SRVS/23-24/00083 (base framework MHC/SRVCS/23-24/00083). It is intentionally unpublished and must not be presented publicly as a confirmed active Genivert contract until the client/procurement entity formally resolves the provider-name inconsistency in the addendum body text.',
    backgroundAndContext:
      'Governance policy prohibits publishing any contract extension whose legal entity naming across cover, recitals, operative clauses, and execution pages exhibits an unresolved discrepancy.',
    scopeOfServices: [
      'Maintain strict publication hold until official addendum clarification or rectification addendum is issued'
    ],
    technicalResponsibilities: [
      'Administrator review and formal procurement verification prior to any public status update'
    ],
    maintenanceApproach: [
      'Governance-first contract verification protocol'
    ],
    capabilitiesDemonstrated: [
      'Institutional Contract Governance',
      'HSQE & Documentation Compliance'
    ],
    extensions: [
      {
        id: 'ext-mulago-theatre-add1',
        reference: 'MHC/SRVS/23-24/00083 Addendum No. 1',
        extensionType: 'Addendum',
        startDate: '13 May 2026',
        endDate: '13 May 2028',
        verificationStatus: 'Withheld — Discrepancy Unresolved',
        notes: 'Operative body clause names another entity while cover, Whereas clause (b), and signatory stamp identify Genivert Systems Ltd. Held pending formal resolution.'
      }
    ],
    updatedAt: '2026-05-11'
  },

  // =========================================================================
  // 2. SELECTED INSTITUTIONAL EXPERIENCE (Organised by Engineering Discipline)
  // =========================================================================
  {
    id: 'exp-mulago-theatre-maintenance',
    slug: 'mulago-hospital-theatre-equipment-maintenance',
    sectionCategory: 'institutional-experience',
    clientInstitution: 'Mulago National Referral Hospital',
    location: 'Kampala, Uganda',
    title: 'Mulago National Referral Hospital – Theatre Equipment Maintenance',
    engineeringDiscipline: 'Biomedical & Surgical Equipment Maintenance',
    contractReference: 'MHC/SRVCS/23-24/00085 · MHC/SRVCS/23-24/00128 · MHC/SRVCS/23-24/00083',
    referenceDisclosedPublicly: true,
    verifiedCommencementDate: '10 November 2023 / 13 May 2024',
    verifiedContractPeriod: 'Framework & scheduled theatre maintenance engagements (24-month framework recorded May 2024)',
    status: 'Documented Institutional Engagement',
    published: true,
    visualTheme: 'biomedical-theatre',
    approvedPhotos: [],
    briefScope:
      'Preventive servicing, calibration support, electrical and mechanical fault diagnostics, and maintenance of operating theatre equipment across national referral theatre suites.',
    projectOverview:
      'Genivert Systems Limited has been contracted across multiple documented engagements at Mulago National Referral Hospital to execute maintenance services for surgical and operating theatre equipment under both task-specific and 24-month framework arrangements.',
    backgroundAndContext:
      'High-throughput surgical suites in Uganda’s flagship national referral hospital require dependable operating theatre systems with minimal unplanned downtime between clinical lists.',
    scopeOfServices: [
      'Scheduled preventive servicing and inspection of operating theatre equipment',
      'Electrical power interface, control circuitry, and safety interlock verification',
      'Corrective fault diagnostics, functional verification, and structured maintenance reporting',
      'Framework call-off technical responsiveness coordinated with hospital theatre engineering personnel'
    ],
    technicalResponsibilities: [
      'Deploy qualified biomedical and electro-mechanical technicians under hospital clinical access protocols',
      'Inspect, test, and verify equipment operational safety prior to clinical return-to-service',
      'Maintain service audit logs for hospital estates and procurement governance'
    ],
    maintenanceApproach: [
      'Scheduled preventive maintenance intervals coordinated around active surgical rosters',
      'Structured fault escalation and component integrity checks',
      'Zero-compromise clinical safety, sterilization zone discipline, and electrical LOTO protocols'
    ],
    capabilitiesDemonstrated: [
      'Biomedical Equipment Maintenance',
      'Hospital Engineering Maintenance Uganda',
      'Theatre Electro-Mechanical Systems',
      'Framework Preventive Maintenance Delivery'
    ],
    extensions: [],
    linkedExperienceOrder: 1,
    updatedAt: '2024-05-13'
  },
  {
    id: 'exp-mulago-lab-ophthalmology',
    slug: 'mulago-hospital-laboratory-and-ophthalmology-equipment-maintenance',
    sectionCategory: 'institutional-experience',
    clientInstitution: 'Mulago National Referral Hospital',
    location: 'Kampala, Uganda',
    title: 'Mulago National Referral Hospital – Laboratory and Ophthalmology Equipment Maintenance',
    engineeringDiscipline: 'Laboratory & Ophthalmology Equipment Maintenance',
    contractReference: 'MHC/SRVCS/23-24/00088',
    referenceDisclosedPublicly: true,
    verifiedCommencementDate: '10 November 2023',
    verifiedContractPeriod: 'Contracted departmental maintenance assignment',
    status: 'Documented Institutional Engagement',
    published: true,
    visualTheme: 'lab-ophthalmology',
    approvedPhotos: [],
    briefScope:
      'Specialized preventive maintenance, optical-mechanical and electrical inspection, and corrective servicing for diagnostic laboratory and ophthalmology equipment.',
    projectOverview:
      'Under documented engagement MHC/SRVCS/23-24/00088 at Mulago National Referral Hospital, Genivert Systems Limited delivered engineering maintenance for specialized clinical laboratory and ophthalmology equipment.',
    backgroundAndContext:
      'Diagnostic laboratories and specialized eye care units rely on precision optical, electronic, and power-sensitive instruments whose availability directly supports clinical diagnosis and specialist procedures.',
    scopeOfServices: [
      'Routine inspection and preventive servicing of clinical laboratory and ophthalmology equipment',
      'Power supply conditioning checks, control electronics diagnostics, and mechanical alignment servicing',
      'Corrective troubleshooting and verified post-maintenance operational checks'
    ],
    technicalResponsibilities: [
      'Interface with specialist laboratory and ophthalmology unit heads to minimize clinic disruption',
      'Verify electrical grounding, clean power interfaces, and safety controls',
      'Document maintenance interventions and equipment condition status for hospital records'
    ],
    maintenanceApproach: [
      'Precision handling of sensitive optical and diagnostic instrumentation',
      'Calibrated test verification and electrostatic/power protection checks',
      'Preventive cleaning, lubrication, and sub-system functional verification'
    ],
    capabilitiesDemonstrated: [
      'Biomedical & Laboratory Equipment Maintenance',
      'Precision Ophthalmology Instrument Servicing',
      'Power Quality Protection for Sensitive Medical Assets',
      'Institutional Clinical Engineering Support'
    ],
    extensions: [],
    linkedExperienceOrder: 2,
    updatedAt: '2023-11-10'
  },
  {
    id: 'exp-butabika-cold-chain',
    slug: 'butabika-hospital-cold-chain-experience',
    sectionCategory: 'institutional-experience',
    clientInstitution: 'Butabika National Referral Mental Hospital',
    location: 'Kampala, Uganda',
    title: 'Butabika National Referral Mental Hospital – Cold Chain Equipment Maintenance',
    engineeringDiscipline: 'Cold-Chain Equipment Maintenance',
    contractReference: 'BH/NCONS/25-26/00205',
    referenceDisclosedPublicly: true,
    verifiedCommencementDate: 'Pending written operational confirmation',
    verifiedContractPeriod: '12 months, renewable (per executed contract)',
    status: 'Requires Execution & Service Confirmation',
    published: true,
    visualTheme: 'cold-chain',
    approvedPhotos: [],
    briefScope:
      'Contracted cold-chain equipment servicing, refrigeration diagnostics, temperature stability verification, and preventive maintenance under national referral hospital standards.',
    projectOverview:
      'This documented institutional assignment covers the servicing and maintenance of cold-chain equipment at Butabika National Referral Mental Hospital, demonstrating Genivert’s technical capability in medical refrigeration and cold-storage engineering.',
    backgroundAndContext:
      'Reliable hospital cold-chain infrastructure safeguards temperature-sensitive clinical commodities through continuous thermal regulation, sealed compressor operation, and protected electrical feeds.',
    scopeOfServices: [
      'Preventive servicing of hospital cold-chain refrigeration equipment',
      'Thermal sensor, controller, and alarm verification',
      'Refrigeration circuit, electrical protection, and compressor performance checks'
    ],
    technicalResponsibilities: [
      'Maintain strict cold-chain continuity protocols during inspection and servicing windows',
      'Identify early component wear across compressors, fans, door seals, and thermostats',
      'Record detailed diagnostic readings and technical service logs'
    ],
    maintenanceApproach: [
      'Structured preventive maintenance checklists tailored to healthcare refrigeration',
      'Root-cause electrical and thermal diagnostics prior to component intervention',
      'Coordinated facility sign-off with hospital pharmacy and estates teams'
    ],
    capabilitiesDemonstrated: [
      'Cold-Chain Equipment Servicing',
      'Healthcare Thermal Reliability Engineering',
      'Preventive Maintenance Governance'
    ],
    extensions: [],
    linkedExperienceOrder: 3,
    updatedAt: '2026-08-03'
  },
  {
    id: 'exp-mulago-generator-servicing',
    slug: 'mulago-hospital-generator-servicing-upper-and-lower',
    sectionCategory: 'institutional-experience',
    clientInstitution: 'Mulago National Referral Hospital',
    location: 'Upper & Lower Mulago, Kampala, Uganda',
    title: 'Mulago National Referral Hospital – Generator Servicing, Upper and Lower Mulago',
    engineeringDiscipline: 'Power Generation & Standby Generator Servicing',
    contractReference: 'MHC/SRVCS/24-25/00057 · MHC/SRVCS/24-25/00058',
    referenceDisclosedPublicly: true,
    verifiedCommencementDate: '21 March 2025',
    verifiedContractPeriod: 'Documented dual-campus generator servicing contracts',
    status: 'Documented Institutional Engagement',
    published: true,
    visualTheme: 'generator-power',
    approvedPhotos: [],
    briefScope:
      'Comprehensive mechanical, electrical, lubrication, filtration, cooling, and control servicing of standby power generators across both Upper and Lower Mulago complexes.',
    projectOverview:
      'Genivert Systems Limited executed two complementary power-generation maintenance contracts at Mulago National Referral Hospital covering standby diesel generators in Lower Mulago (MHC/SRVCS/24-25/00057) and Upper Mulago (MHC/SRVCS/24-25/00058).',
    backgroundAndContext:
      'National referral hospital campuses depend on multi-unit standby diesel power plants to transition seamlessly during grid disturbances and protect critical inpatient, surgical, and diagnostic loads.',
    scopeOfServices: [
      'Engine oil, oil filter, fuel filter, and air filtration servicing on institutional standby generators',
      'Cooling system inspection, radiator condition checks, belt tensioning, and battery health testing',
      'Alternator, AVR, starter circuit, and ATS/control panel operational checks',
      'No-load/operational test runs and fault diagnostics across Upper and Lower Mulago plant rooms'
    ],
    technicalResponsibilities: [
      'Coordinate plant maintenance so hospital backup redundancy remains intact throughout servicing',
      'Inspect emergency shutdown safeties, sensors, and battery charging circuits',
      'Deliver plant condition reports to hospital electrical engineering leadership'
    ],
    maintenanceApproach: [
      'OEM-grade filtration, fluids, and multi-point mechanical/electrical inspection protocol',
      'Pre-servicing Lock-Out/Tag-Out (LOTO) isolation and post-service transfer verification',
      'Dual-campus scheduling minimizing operational risk to critical wards'
    ],
    capabilitiesDemonstrated: [
      'Generator Servicing Uganda',
      'Institutional Standby Power Plant Maintenance',
      'ATS & Control Panel Diagnostics',
      'Hospital Critical Power Redundancy Support'
    ],
    extensions: [],
    linkedExperienceOrder: 4,
    updatedAt: '2025-03-21'
  },
  {
    id: 'exp-mulago-hvac-maintenance',
    slug: 'mulago-hospital-air-conditioning-maintenance',
    sectionCategory: 'institutional-experience',
    clientInstitution: 'Mulago National Referral Hospital',
    location: 'Upper & Lower Mulago, Kampala, Uganda',
    title: 'Mulago National Referral Hospital – Air-Conditioning Maintenance',
    engineeringDiscipline: 'Commercial & Clinical HVAC Maintenance',
    contractReference: 'MHC/SUPLS/22-23/00039 · MHC/SRVCS/23-24/00048',
    referenceDisclosedPublicly: true,
    verifiedCommencementDate: 'December 2022 · April 2024 (24-month framework)',
    verifiedContractPeriod: 'Multi-year project & 24-month framework HVAC servicing',
    status: 'Documented Institutional Engagement',
    published: true,
    visualTheme: 'hvac-ecu',
    approvedPhotos: [],
    briefScope:
      'Preventive maintenance, servicing, and replacement of obsolete air conditioners in Upper Mulago alongside ducted air-conditioning systems at Lower Mulago Radiology.',
    projectOverview:
      'Genivert Systems Limited has supported Mulago National Referral Hospital across both capital replacement/remediation (MHC/SUPLS/22-23/00039 covering Upper Mulago obsolete units and Lower Mulago Radiology ductable air conditioners) and a 24-month Upper Mulago framework maintenance contract (MHC/SRVCS/23-24/00048).',
    backgroundAndContext:
      'Radiology imaging suites, clinical consulting spaces, and hospital administrative zones depend on continuous thermal removal and indoor air comfort to protect imaging equipment and patient care environments.',
    scopeOfServices: [
      'Preventive cleaning, coil servicing, refrigerant pressure verification, and electrical checks on Upper Mulago AC systems',
      'Decommissioning of obsolete AC units and installation/commissioning of replacement systems',
      'Servicing of ducted air-conditioning equipment serving the Radiology Department in Lower Mulago',
      '24-month framework preventive maintenance and reactive fault call-out execution'
    ],
    technicalResponsibilities: [
      'Maintain continuous cooling readiness for heat-sensitive radiology and clinical rooms',
      'Execute safe electrical disconnection, mounting, drainage, and pressure testing',
      'Log unit service histories across hospital departments'
    ],
    maintenanceApproach: [
      'Scheduled framework preventive rounds supplemented by responsive fault clearance',
      'Thermal and amp-draw diagnostics to detect compressor stress before failure',
      'Clinical coordination ensuring uninterrupted imaging and patient workflows'
    ],
    capabilitiesDemonstrated: [
      'Commercial HVAC Maintenance',
      'Hospital Radiology & Ducted Cooling Systems',
      'HVAC Retrofit & Replacement Engineering',
      'Multi-Year Framework Maintenance Execution'
    ],
    extensions: [],
    linkedExperienceOrder: 5,
    updatedAt: '2024-04-02'
  },
  {
    id: 'exp-mulago-ecu-hvac-improvement',
    slug: 'mulago-hospital-ecu-air-conditioning-improvement',
    sectionCategory: 'institutional-experience',
    clientInstitution: 'Mulago National Referral Hospital',
    location: 'Lower Mulago, Kampala, Uganda',
    title: 'Mulago National Referral Hospital – Air-Conditioning Improvement in Environmentally Controlled Units',
    engineeringDiscipline: 'Commercial & Clinical HVAC Maintenance',
    contractReference: 'MHC/SRVS/25-26/00068',
    referenceDisclosedPublicly: true,
    verifiedCommencementDate: 'Commencement date under verification',
    verifiedContractPeriod: 'Targeted Lower Mulago ECU HVAC improvement contract',
    status: 'Commencement & Execution Verification Pending',
    published: true,
    visualTheme: 'hvac-ecu',
    approvedPhotos: [],
    briefScope:
      'Engineering improvement works to restore and stabilize air-conditioning performance inside environmentally controlled clinical units in Lower Mulago.',
    projectOverview:
      'Contracted under reference MHC/SRVS/25-26/00068, this Lower Mulago assignment focuses on improving air-conditioning reliability and environmental control across specialized hospital units. Commencement and execution confirmation remain under verification.',
    backgroundAndContext:
      'Environmentally controlled clinical units require tighter temperature stability, clean filtration, and resilient electrical control compared to standard comfort cooling.',
    scopeOfServices: [
      'Comprehensive evaluation of air-conditioning deficiencies in Lower Mulago environmentally controlled units',
      'Targeted mechanical, refrigerant, airflow, and electrical control remediation',
      'Verification of stable cooling operation and control responsiveness'
    ],
    technicalResponsibilities: [
      'Diagnose root causes of thermal drift and airflow imbalances within controlled clinical units',
      'Coordinate remediation phases safely around hospital clinical operations',
      'Verify electrical protection and temperature control stability prior to sign-off'
    ],
    maintenanceApproach: [
      'Zone-by-zone thermal and airflow verification',
      'Strict hygiene, dust containment, and hospital HSQE controls',
      'Post-intervention performance logging'
    ],
    capabilitiesDemonstrated: [
      'Environmentally Controlled Unit HVAC Engineering',
      'Clinical Airflow & Thermal Stabilization',
      'Institutional Electro-Mechanical Remediation'
    ],
    extensions: [],
    linkedExperienceOrder: 6,
    updatedAt: '2026-02-09'
  },
  {
    id: 'exp-uhi-hvac-pm',
    slug: 'uganda-heart-institute-air-conditioning-preventive-maintenance',
    sectionCategory: 'institutional-experience',
    clientInstitution: 'Uganda Heart Institute',
    location: 'Kampala, Uganda',
    title: 'Uganda Heart Institute – Air-Conditioning Preventive Maintenance',
    engineeringDiscipline: 'Commercial & Clinical HVAC Maintenance',
    contractReference: 'UHI/SRVCS/24-25/04255',
    referenceDisclosedPublicly: true,
    verifiedCommencementDate: '25 April 2025',
    verifiedContractPeriod: '1 year (annual), renewable',
    status: 'Documented Institutional Engagement',
    published: true,
    visualTheme: 'hvac-ecu',
    approvedPhotos: [],
    briefScope:
      'Annual periodic preventive service and maintenance of air-conditioning systems supporting specialist cardiac care, diagnostic labs, and administrative facilities.',
    projectOverview:
      'Under contract reference UHI/SRVCS/24-25/04255, Genivert Systems Limited provides annual periodic preventive service and maintenance of air-conditioning infrastructure for the Uganda Heart Institute.',
    backgroundAndContext:
      'Specialist cardiac centers operate continuous diagnostic, clinical, and inpatient environments where air quality, humidity control, and thermal stability are essential to clinical readiness and biomedical asset longevity.',
    scopeOfServices: [
      'Periodic preventive cleaning and sanitization of indoor evaporator coils, filters, and condensate drains',
      'Outdoor condenser inspection, fan motor checks, and refrigerant pressure verification',
      'Electrical terminal tightening, thermostat verification, and safety cut-out checks',
      'Structured preventive maintenance service reporting per cycle'
    ],
    technicalResponsibilities: [
      'Deliver scheduled periodic maintenance aligned with UHI clinical calendars',
      'Detect and remedy minor wear items proactively to prevent unscheduled cooling loss',
      'Submit technical service documentation for institutional engineering verification'
    ],
    maintenanceApproach: [
      'Planned periodic preventive servicing on annual renewable framework terms',
      'Hospital-grade hygiene and electrical isolation practices',
      'Proactive spare-parts readiness advisory'
    ],
    capabilitiesDemonstrated: [
      'Commercial & Clinical HVAC Maintenance',
      'Specialist Cardiac Center Facility Support',
      'Annual Preventive Maintenance Planning'
    ],
    extensions: [],
    linkedExperienceOrder: 7,
    updatedAt: '2025-04-25'
  },
  {
    id: 'exp-uhi-laundry-pm',
    slug: 'uganda-heart-institute-laundry-equipment-preventive-maintenance',
    sectionCategory: 'institutional-experience',
    clientInstitution: 'Uganda Heart Institute',
    location: 'Kampala, Uganda',
    title: 'Uganda Heart Institute – Laundry Equipment Preventive Maintenance',
    engineeringDiscipline: 'Institutional Laundry Equipment Preventive Maintenance',
    contractReference: 'UHI/SRVCS/24-25/04101',
    referenceDisclosedPublicly: true,
    verifiedCommencementDate: '28 October 2024',
    verifiedContractPeriod: '1 year (annual), renewable',
    status: 'Documented Institutional Engagement',
    published: true,
    visualTheme: 'laundry-systems',
    approvedPhotos: [],
    briefScope:
      'Annual periodic preventive service and maintenance of institutional hospital laundry equipment ensuring dependable linen processing and clinical infection-control readiness.',
    projectOverview:
      'Genivert Systems Limited was contracted by the Uganda Heart Institute under reference UHI/SRVCS/24-25/04101 to perform annual periodic preventive service and maintenance of heavy-duty institutional laundry equipment.',
    backgroundAndContext:
      'Hospital laundry operations are mission-critical to surgical and ward infection prevention control. Preventive electro-mechanical maintenance keeps commercial washers, extractors, dryers, and heating elements operating safely without prolonged bottlenecks.',
    scopeOfServices: [
      'Periodic mechanical inspection of drive belts, bearings, seals, valves, and drum assemblies',
      'Electrical control panel inspection, contactor checks, heating element testing, and emergency stop verification',
      'Water inlet, drainage, thermal safety, and cycle-control diagnostics',
      'Preventive lubrication, alignment, and documented post-service test cycles'
    ],
    technicalResponsibilities: [
      'Keep institutional laundry assets reliable for daily hospital linen turnaround',
      'Inspect electrical insulation resistance, earth bonding, and overload protection',
      'Advise facility engineers on proactive wear-part replacement'
    ],
    maintenanceApproach: [
      'Quarterly/periodic planned preventive routines coordinated with laundry shift windows',
      'Electro-mechanical and thermal safety inspection standards',
      'Traceable job cards and condition checklists per machine'
    ],
    capabilitiesDemonstrated: [
      'Institutional Laundry Equipment Maintenance',
      'Industrial Electro-Mechanical & Heating Controls',
      'Preventive Maintenance Governance for Healthcare'
    ],
    extensions: [],
    linkedExperienceOrder: 8,
    updatedAt: '2024-10-28'
  }
];

// STRICTLY ADMINISTRATOR-ONLY EVIDENCE REGISTER
// Never imported or rendered in public pages or public exports.
export const INITIAL_ADMIN_EVIDENCE_REGISTER: AdminEvidenceRecord[] = [
  {
    id: 'ev-butabika-00205',
    projectId: 'cc-butabika-cold-chain',
    clientInstitution: 'Butabika National Referral Mental Hospital',
    contractTitle: 'Servicing and Maintenance of Cold Chain Equipment',
    contractReference: 'BH/NCONS/25-26/00205',
    agreementType: 'Contract Agreement',
    confidentialContractAmountUGX: 'UGX 199,995,840/= (taxes inclusive)',
    documentDateRecorded: '03 August 2026 (stamped)',
    signatoryVerificationNote: 'Executed with Executive Director & Genivert Systems Limited corporate stamps.',
    discrepancyResolved: true,
    internalComplianceNotes: 'Verify formal operational commencement letter and active quarterly service reports before changing public status to Confirmed Active.',
    sourceArchiveReference: 'Protected Vault Archive · Doc Set A (Pages 1–3)',
    serviceReportLogCount: 0,
    completionCertificateStatus: 'Not Applicable (Ongoing/Pending)'
  },
  {
    id: 'ev-mulago-00083-add1',
    projectId: 'cc-mulago-theatre-addendum-hold',
    clientInstitution: 'Mulago National Referral Hospital',
    contractTitle: 'Addendum No. 1 — Maintenance Service of Theatre Equipment',
    contractReference: 'MHC/SRVS/23-24/00083 (Base Framework: MHC/SRVCS/23-24/00083)',
    agreementType: 'Addendum',
    confidentialContractAmountUGX: 'Framework Addendum (May 2026 – May 2028)',
    documentDateRecorded: '11 May 2026 (stamped)',
    signatoryVerificationNote: 'Cover & Whereas clause (b) & signature stamp reference Genivert Systems Ltd; body clause 1 names MS. Brivid (U) Ltd.',
    discrepancyFlag: 'Provider-name inconsistency: Addendum p.5 operative body names MS. Brivid (U) Ltd while p.4 cover & p.6 signature/stamp show Genivert Systems Ltd.',
    discrepancyResolved: false,
    internalComplianceNotes: 'HOLD PUBLICATION. Obtain formal addendum rectification letter from Mulago National Referral Hospital PDU confirming legal provider identity before publishing.',
    sourceArchiveReference: 'Protected Vault Archive · Doc Set B (Pages 4–6)',
    serviceReportLogCount: 0,
    completionCertificateStatus: 'Not Applicable (Ongoing/Pending)'
  },
  {
    id: 'ev-mulago-00068',
    projectId: 'cc-mulago-lower-ecu-hvac',
    clientInstitution: 'Mulago National Referral Hospital',
    contractTitle: 'Improvement of Air-Conditioning Status in Environmentally Controlled Units in Lower Mulago',
    contractReference: 'MHC/SRVS/25-26/00068',
    agreementType: 'Contract Agreement',
    confidentialContractAmountUGX: 'UGX 148,821,600/= (taxes inclusive)',
    documentDateRecorded: 'February 2026 (cover) / 09 Feb 2025–2026 (witness/stamp variance)',
    signatoryVerificationNote: 'Signed/stamped by Mulago Hospital and Genivert Systems Ltd. Note minor year discrepancy between 2026 cover/witness and 2025 body/stamp.',
    discrepancyFlag: 'Verify exact site handover / commencement date and current execution status due to Feb 2025/2026 date variance in scanned copy.',
    discrepancyResolved: false,
    internalComplianceNotes: 'Confirm site commencement notice and works progress report prior to marking Confirmed Active.',
    sourceArchiveReference: 'Protected Vault Archive · Doc Set C (Pages 7–9)',
    serviceReportLogCount: 0,
    completionCertificateStatus: 'In Progress'
  },
  {
    id: 'ev-mulago-00057',
    projectId: 'exp-mulago-generator-servicing',
    clientInstitution: 'Mulago National Referral Hospital',
    contractTitle: 'Servicing of Power Generators in Lower Mulago',
    contractReference: 'MHC/SRVCS/24-25/00057',
    agreementType: 'Contract Agreement',
    confidentialContractAmountUGX: 'UGX 27,895,200/=',
    documentDateRecorded: '21 March 2025',
    signatoryVerificationNote: 'Executed contract on file.',
    discrepancyResolved: true,
    internalComplianceNotes: 'Scope covers three power generators in Lower Mulago. Upload signed job cards / completion certificate if available.',
    sourceArchiveReference: 'Protected Vault Archive · Doc Set D (Pages 10–12)',
    serviceReportLogCount: 3,
    completionCertificateStatus: 'In Progress'
  },
  {
    id: 'ev-mulago-00058',
    projectId: 'exp-mulago-generator-servicing',
    clientInstitution: 'Mulago National Referral Hospital',
    contractTitle: 'Servicing Three Power Generators in Upper Mulago',
    contractReference: 'MHC/SRVCS/24-25/00058',
    agreementType: 'Contract Agreement',
    confidentialContractAmountUGX: 'UGX 16,042,100/=',
    documentDateRecorded: '21 March 2025',
    signatoryVerificationNote: 'Executed contract on file.',
    discrepancyResolved: true,
    internalComplianceNotes: 'Paired with Lower Mulago contract 00057. Keep confidential sums strictly off public pages.',
    sourceArchiveReference: 'Protected Vault Archive · Doc Set E (Pages 13–15)',
    serviceReportLogCount: 3,
    completionCertificateStatus: 'In Progress'
  },
  {
    id: 'ev-mulago-00039',
    projectId: 'exp-mulago-hvac-maintenance',
    clientInstitution: 'Mulago National Referral Hospital',
    contractTitle: 'Maintenance, Servicing & Replacement of Obsolete Air Conditioners (Upper Mulago & Lower Mulago Radiology)',
    contractReference: 'MHC/SUPLS/22-23/00039',
    agreementType: 'Contract Agreement',
    confidentialContractAmountUGX: 'UGX 116,631,200/= (VAT inclusive)',
    documentDateRecorded: '13 December 2022',
    signatoryVerificationNote: 'Executed contract agreement on file.',
    discrepancyResolved: true,
    internalComplianceNotes: 'Upload official handover/completion certificate if required for bid submissions.',
    sourceArchiveReference: 'Protected Vault Archive · Doc Set F (Pages 16–18)',
    serviceReportLogCount: 4,
    completionCertificateStatus: 'On File'
  },
  {
    id: 'ev-mulago-00048',
    projectId: 'exp-mulago-hvac-maintenance',
    clientInstitution: 'Mulago National Referral Hospital',
    contractTitle: 'Maintenance Service for Air Conditioners in Upper Mulago (Framework)',
    contractReference: 'MHC/SRVCS/23-24/00048',
    agreementType: 'Framework Contract',
    confidentialContractAmountUGX: '24-month Framework Contract',
    documentDateRecorded: '02 April 2024',
    signatoryVerificationNote: 'Executed 24-month framework contract on file.',
    discrepancyResolved: true,
    internalComplianceNotes: 'Consolidated under Mulago Air-Conditioning Maintenance experience profile.',
    sourceArchiveReference: 'Protected Vault Archive · Doc Set G (Pages 28–30)',
    serviceReportLogCount: 6,
    completionCertificateStatus: 'In Progress'
  },
  {
    id: 'ev-mulago-00085',
    projectId: 'exp-mulago-theatre-maintenance',
    clientInstitution: 'Mulago National Referral Hospital',
    contractTitle: 'Maintenance of Theatre Equipment (Nov 2023)',
    contractReference: 'MHC/SRVCS/23-24/00085',
    agreementType: 'Contract Agreement',
    confidentialContractAmountUGX: 'UGX 164,800,000/=',
    documentDateRecorded: '10 November 2023',
    signatoryVerificationNote: 'Executed contract on file.',
    discrepancyResolved: true,
    internalComplianceNotes: 'Consolidated under Theatre Equipment Maintenance experience.',
    sourceArchiveReference: 'Protected Vault Archive · Doc Set H (Pages 19–21)',
    serviceReportLogCount: 4,
    completionCertificateStatus: 'On File'
  },
  {
    id: 'ev-mulago-00088',
    projectId: 'exp-mulago-lab-ophthalmology',
    clientInstitution: 'Mulago National Referral Hospital',
    contractTitle: 'Maintenance of Laboratory and Ophthalmology Equipment',
    contractReference: 'MHC/SRVCS/23-24/00088',
    agreementType: 'Contract Agreement',
    confidentialContractAmountUGX: 'UGX 161,200,000/=',
    documentDateRecorded: '10 November 2023',
    signatoryVerificationNote: 'Cover ref MHC/SRVCS/23-24/00088 (minor header typo 00085 printed on inner page 23).',
    discrepancyResolved: true,
    internalComplianceNotes: 'Inner page header print mismatch noted for audit clarity.',
    sourceArchiveReference: 'Protected Vault Archive · Doc Set I (Pages 22–24)',
    serviceReportLogCount: 4,
    completionCertificateStatus: 'On File'
  },
  {
    id: 'ev-mulago-00128',
    projectId: 'exp-mulago-theatre-maintenance',
    clientInstitution: 'Mulago National Referral Hospital',
    contractTitle: 'Maintenance of Theatre Equipment (May 2024)',
    contractReference: 'MHC/SRVCS/23-24/00128',
    agreementType: 'Contract Agreement',
    confidentialContractAmountUGX: 'UGX 197,856,500/=',
    documentDateRecorded: '13 May 2024',
    signatoryVerificationNote: 'Executed agreement on file.',
    discrepancyResolved: true,
    internalComplianceNotes: 'Part of consolidated Mulago Theatre Equipment Maintenance profile.',
    sourceArchiveReference: 'Protected Vault Archive · Doc Set J (Pages 25–27)',
    serviceReportLogCount: 4,
    completionCertificateStatus: 'On File'
  },
  {
    id: 'ev-mulago-00083-base',
    projectId: 'exp-mulago-theatre-maintenance',
    clientInstitution: 'Mulago National Referral Hospital',
    contractTitle: 'Maintenance Service for Theatre Equipment (Framework)',
    contractReference: 'MHC/SRVCS/23-24/00083',
    agreementType: 'Framework Contract',
    confidentialContractAmountUGX: '24-month Framework Contract',
    documentDateRecorded: '13 May 2024',
    signatoryVerificationNote: 'Base 24-month framework contract executed cleanly with M/S Genivert System Ltd.',
    discrepancyResolved: true,
    internalComplianceNotes: 'Do not attach Addendum No. 1 extension claim until Brivid/Genivert discrepancy is cleared.',
    sourceArchiveReference: 'Protected Vault Archive · Doc Set K (Pages 31–33)',
    serviceReportLogCount: 5,
    completionCertificateStatus: 'In Progress'
  },
  {
    id: 'ev-uhi-04101',
    projectId: 'exp-uhi-laundry-pm',
    clientInstitution: 'Uganda Heart Institute',
    contractTitle: 'Annual Periodic Preventive, Service & Maintenance of Laundry Equipment',
    contractReference: 'UHI/SRVCS/24-25/04101',
    agreementType: 'Contract Agreement',
    confidentialContractAmountUGX: 'UGX 14,311,040/= (taxes inclusive)',
    documentDateRecorded: '28 October 2024 (stamped)',
    signatoryVerificationNote: 'Executed annual renewable contract on file.',
    discrepancyResolved: true,
    internalComplianceNotes: 'Track annual renewal dates and quarterly PM reports.',
    sourceArchiveReference: 'Protected Vault Archive · Doc Set L (Pages 34–36)',
    serviceReportLogCount: 4,
    completionCertificateStatus: 'In Progress'
  },
  {
    id: 'ev-uhi-04255',
    projectId: 'exp-uhi-hvac-pm',
    clientInstitution: 'Uganda Heart Institute',
    contractTitle: 'Annual Periodic Preventive, Service & Maintenance of Air Conditioners',
    contractReference: 'UHI/SRVCS/24-25/04255',
    agreementType: 'Contract Agreement',
    confidentialContractAmountUGX: 'UGX 17,381,400/= (taxes inclusive)',
    documentDateRecorded: '25 April 2025',
    signatoryVerificationNote: 'Executed annual renewable contract on file.',
    discrepancyResolved: true,
    internalComplianceNotes: 'Track annual renewal options and AC service checklists.',
    sourceArchiveReference: 'Protected Vault Archive · Doc Set M (Pages 37–39)',
    serviceReportLogCount: 4,
    completionCertificateStatus: 'In Progress'
  }
];

export const INITIAL_PROJECTS_REGISTRY: ProjectsRegistryState = {
  disciplines: INITIAL_ENGINEERING_DISCIPLINES,
  projects: INITIAL_INSTITUTIONAL_PROJECTS,
  evidenceRegister: INITIAL_ADMIN_EVIDENCE_REGISTER
};
