import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  AdminEvidenceRecord,
  ApprovedPhotoAsset,
  ContractExtension,
  ContractStatus,
  InstitutionalProjectRecord,
  ProjectsRegistryState
} from '../types';
import {
  INITIAL_ADMIN_EVIDENCE_REGISTER,
  INITIAL_ENGINEERING_DISCIPLINES,
  INITIAL_INSTITUTIONAL_PROJECTS,
  INITIAL_PROJECTS_REGISTRY
} from '../data/contractsData';

const PUBLIC_STORAGE_KEY = 'genivert_projects_public_v1';
const ADMIN_AUTH_VERIFIER_KEY = 'genivert_admin_auth_verifier_v1';
const EVIDENCE_STORAGE_KEY = 'genivert_evidence_register_v1';

interface AdminAuthVerifier {
  saltHex: string;
  hashHex: string;
  configuredAt: string;
}

interface ProjectsRegistryContextValue {
  disciplines: string[];
  projects: InstitutionalProjectRecord[];
  evidenceRegister: AdminEvidenceRecord[];
  isAdminAuthenticated: boolean;
  isAdminConfigured: boolean;
  setupAdminPasscode: (passcode: string) => Promise<{ ok: boolean; error?: string }>;
  unlockAdmin: (passcode: string) => Promise<{ ok: boolean; error?: string }>;
  lockAdmin: () => void;
  addDiscipline: (name: string) => boolean;
  saveProject: (record: InstitutionalProjectRecord) => { ok: boolean; error?: string };
  togglePublishProject: (id: string, nextPublished: boolean) => { ok: boolean; error?: string };
  updateProjectStatus: (id: string, status: ContractStatus) => void;
  addProjectExtension: (projectId: string, ext: ContractExtension) => void;
  attachProjectPhoto: (projectId: string, photo: ApprovedPhotoAsset) => void;
  removeProjectPhoto: (projectId: string, photoId: string) => void;
  moveCompletedToExperience: (projectId: string, targetDiscipline: string) => void;
  resolveProviderDiscrepancy: (projectId: string, resolutionNote: string) => void;
  addEvidenceRecord: (record: AdminEvidenceRecord) => void;
  updateEvidenceRecord: (record: AdminEvidenceRecord) => void;
  exportPublicRegistryJSON: () => string;
  importPublicRegistryJSON: (rawJson: string) => { ok: boolean; error?: string };
  resetRegistryToBaseline: () => void;
}

const ProjectsRegistryContext = createContext<ProjectsRegistryContextValue | null>(null);

const bytesToHex = (bytes: Uint8Array): string =>
  Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');

const hashPasscodeWithSalt = async (passcode: string, saltHex: string): Promise<string> => {
  const encoder = new TextEncoder();
  const data = encoder.encode(`${saltHex}:${passcode}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return bytesToHex(new Uint8Array(digest));
};

const loadStoredPublicState = (): {
  disciplines: string[];
  projects: InstitutionalProjectRecord[];
} => {
  try {
    const raw = localStorage.getItem(PUBLIC_STORAGE_KEY);
    if (!raw) {
      return {
        disciplines: INITIAL_ENGINEERING_DISCIPLINES,
        projects: INITIAL_INSTITUTIONAL_PROJECTS
      };
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed?.projects) && Array.isArray(parsed?.disciplines)) {
      return {
        disciplines: parsed.disciplines,
        projects: parsed.projects
      };
    }
  } catch {
    // Fallback cleanly to verified baseline if storage is corrupt
  }
  return {
    disciplines: INITIAL_ENGINEERING_DISCIPLINES,
    projects: INITIAL_INSTITUTIONAL_PROJECTS
  };
};

const loadStoredEvidence = (): AdminEvidenceRecord[] => {
  try {
    const raw = localStorage.getItem(EVIDENCE_STORAGE_KEY);
    if (!raw) return INITIAL_ADMIN_EVIDENCE_REGISTER;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Fallback to initial evidence baseline
  }
  return INITIAL_ADMIN_EVIDENCE_REGISTER;
};

const readStoredVerifier = (): AdminAuthVerifier | null => {
  try {
    const raw = localStorage.getItem(ADMIN_AUTH_VERIFIER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.saltHex && parsed?.hashHex) return parsed;
  } catch {
    // Ignore parse error
  }
  return null;
};

export const ProjectsRegistryProvider: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const initialPublic = loadStoredPublicState();
  const [disciplines, setDisciplines] = useState<string[]>(initialPublic.disciplines);
  const [projects, setProjects] = useState<InstitutionalProjectRecord[]>(initialPublic.projects);
  const [evidenceRegister, setEvidenceRegister] = useState<AdminEvidenceRecord[]>(() =>
    loadStoredEvidence()
  );

  // Admin auth state strictly held in React memory (never persisted as raw token in localStorage)
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [verifier, setVerifier] = useState<AdminAuthVerifier | null>(() => readStoredVerifier());

  useEffect(() => {
    try {
      localStorage.setItem(PUBLIC_STORAGE_KEY, JSON.stringify({ disciplines, projects }));
    } catch {
      // Ignore storage quota exceptions cleanly
    }
  }, [disciplines, projects]);

  useEffect(() => {
    try {
      localStorage.setItem(EVIDENCE_STORAGE_KEY, JSON.stringify(evidenceRegister));
    } catch {
      // Ignore storage quota exceptions cleanly
    }
  }, [evidenceRegister]);

  const setupAdminPasscode = useCallback(
    async (passcode: string): Promise<{ ok: boolean; error?: string }> => {
      if (readStoredVerifier()) {
        return { ok: false, error: 'Administrator passcode is already configured.' };
      }
      if (!passcode || passcode.trim().length < 8) {
        return { ok: false, error: 'Use a strong passcode of at least 8 characters.' };
      }
      const salt = new Uint8Array(16);
      crypto.getRandomValues(salt);
      const saltHex = bytesToHex(salt);
      const hashHex = await hashPasscodeWithSalt(passcode.trim(), saltHex);
      const nextVerifier: AdminAuthVerifier = {
        saltHex,
        hashHex,
        configuredAt: new Date().toISOString()
      };
      localStorage.setItem(ADMIN_AUTH_VERIFIER_KEY, JSON.stringify(nextVerifier));
      setVerifier(nextVerifier);
      setIsAdminAuthenticated(true);
      return { ok: true };
    },
    []
  );

  const unlockAdmin = useCallback(
    async (passcode: string): Promise<{ ok: boolean; error?: string }> => {
      const current = readStoredVerifier();
      if (!current) {
        return { ok: false, error: 'Administrator passcode not configured yet.' };
      }
      const attemptHash = await hashPasscodeWithSalt(passcode.trim(), current.saltHex);
      if (attemptHash !== current.hashHex) {
        return { ok: false, error: 'Incorrect administrator passcode.' };
      }
      setIsAdminAuthenticated(true);
      return { ok: true };
    },
    []
  );

  const lockAdmin = useCallback(() => {
    setIsAdminAuthenticated(false);
  }, []);

  const addDiscipline = useCallback((name: string): boolean => {
    const clean = name.trim();
    if (!clean) return false;
    setDisciplines((prev) => (prev.includes(clean) ? prev : [...prev, clean]));
    return true;
  }, []);

  const saveProject = useCallback(
    (record: InstitutionalProjectRecord): { ok: boolean; error?: string } => {
      if (record.requiresProviderResolution && record.published) {
        return {
          ok: false,
          error:
            'This record has an unresolved provider-name discrepancy and cannot be published until resolved.'
        };
      }
      const normalizedRecord: InstitutionalProjectRecord = {
        ...record,
        updatedAt: new Date().toISOString().slice(0, 10)
      };
      setProjects((prev) => {
        const exists = prev.some((p) => p.id === normalizedRecord.id);
        return exists
          ? prev.map((p) => (p.id === normalizedRecord.id ? normalizedRecord : p))
          : [normalizedRecord, ...prev];
      });
      if (normalizedRecord.engineeringDiscipline) {
        setDisciplines((prev) =>
          prev.includes(normalizedRecord.engineeringDiscipline)
            ? prev
            : [...prev, normalizedRecord.engineeringDiscipline]
        );
      }
      return { ok: true };
    },
    []
  );

  const togglePublishProject = useCallback(
    (id: string, nextPublished: boolean): { ok: boolean; error?: string } => {
      const target = projects.find((p) => p.id === id);
      if (!target) return { ok: false, error: 'Project record not found.' };
      if (nextPublished && target.requiresProviderResolution) {
        return {
          ok: false,
          error:
            'Publication blocked: Resolve the provider-name discrepancy in the Evidence Register before publishing.'
        };
      }
      setProjects((prev) =>
        prev.map((p) =>
          p.id === id
            ? { ...p, published: nextPublished, updatedAt: new Date().toISOString().slice(0, 10) }
            : p
        )
      );
      return { ok: true };
    },
    [projects]
  );

  const updateProjectStatus = useCallback((id: string, status: ContractStatus) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status, updatedAt: new Date().toISOString().slice(0, 10) }
          : p
      )
    );
  }, []);

  const addProjectExtension = useCallback((projectId: string, ext: ContractExtension) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              extensions: [...p.extensions, ext],
              verifiedEndDate: ext.endDate || p.verifiedEndDate,
              updatedAt: new Date().toISOString().slice(0, 10)
            }
          : p
      )
    );
  }, []);

  const attachProjectPhoto = useCallback((projectId: string, photo: ApprovedPhotoAsset) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              approvedPhotos: [...p.approvedPhotos, photo],
              updatedAt: new Date().toISOString().slice(0, 10)
            }
          : p
      )
    );
  }, []);

  const removeProjectPhoto = useCallback((projectId: string, photoId: string) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              approvedPhotos: p.approvedPhotos.filter((ph) => ph.id !== photoId),
              updatedAt: new Date().toISOString().slice(0, 10)
            }
          : p
      )
    );
  }, []);

  const moveCompletedToExperience = useCallback(
    (projectId: string, targetDiscipline: string) => {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === projectId
            ? {
                ...p,
                sectionCategory: 'institutional-experience',
                engineeringDiscipline: targetDiscipline || p.engineeringDiscipline,
                status: 'Completed — Moved to Experience',
                published: p.requiresProviderResolution ? false : p.published,
                updatedAt: new Date().toISOString().slice(0, 10)
              }
            : p
        )
      );
    },
    []
  );

  const resolveProviderDiscrepancy = useCallback((projectId: string, resolutionNote: string) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              requiresProviderResolution: false,
              status: 'Commencement & Execution Verification Pending',
              verifiedCommencementDate: resolutionNote || p.verifiedCommencementDate,
              updatedAt: new Date().toISOString().slice(0, 10)
            }
          : p
      )
    );
    setEvidenceRegister((prev) =>
      prev.map((ev) =>
        ev.projectId === projectId
          ? {
              ...ev,
              discrepancyResolved: true,
              internalComplianceNotes: `${ev.internalComplianceNotes} | Resolved: ${resolutionNote}`
            }
          : ev
      )
    );
  }, []);

  const addEvidenceRecord = useCallback((record: AdminEvidenceRecord) => {
    setEvidenceRegister((prev) => [record, ...prev]);
  }, []);

  const updateEvidenceRecord = useCallback((record: AdminEvidenceRecord) => {
    setEvidenceRegister((prev) => prev.map((ev) => (ev.id === record.id ? record : ev)));
  }, []);

  const exportPublicRegistryJSON = useCallback(() => {
    // Strictly exports ONLY public projects & disciplines — NEVER confidential Evidence Register!
    const payload: Pick<ProjectsRegistryState, 'disciplines' | 'projects'> = {
      disciplines,
      projects
    };
    return JSON.stringify(payload, null, 2);
  }, [disciplines, projects]);

  const importPublicRegistryJSON = useCallback(
    (rawJson: string): { ok: boolean; error?: string } => {
      try {
        const parsed = JSON.parse(rawJson);
        if (!Array.isArray(parsed?.disciplines) || !Array.isArray(parsed?.projects)) {
          return { ok: false, error: 'Invalid JSON schema: expected disciplines and projects arrays.' };
        }
        setDisciplines(parsed.disciplines);
        setProjects(parsed.projects);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Malformed JSON file. Import aborted.' };
      }
    },
    []
  );

  const resetRegistryToBaseline = useCallback(() => {
    setDisciplines(INITIAL_PROJECTS_REGISTRY.disciplines);
    setProjects(INITIAL_PROJECTS_REGISTRY.projects);
    setEvidenceRegister(INITIAL_PROJECTS_REGISTRY.evidenceRegister);
  }, []);

  return (
    <ProjectsRegistryContext.Provider
      value={{
        disciplines,
        projects,
        evidenceRegister: isAdminAuthenticated ? evidenceRegister : [],
        isAdminAuthenticated,
        isAdminConfigured: Boolean(verifier),
        setupAdminPasscode,
        unlockAdmin,
        lockAdmin,
        addDiscipline,
        saveProject,
        togglePublishProject,
        updateProjectStatus,
        addProjectExtension,
        attachProjectPhoto,
        removeProjectPhoto,
        moveCompletedToExperience,
        resolveProviderDiscrepancy,
        addEvidenceRecord,
        updateEvidenceRecord,
        exportPublicRegistryJSON,
        importPublicRegistryJSON,
        resetRegistryToBaseline
      }}
    >
      {children}
    </ProjectsRegistryContext.Provider>
  );
};

export const useProjectsRegistry = () => {
  const ctx = useContext(ProjectsRegistryContext);
  if (!ctx) {
    throw new Error('useProjectsRegistry must be used inside ProjectsRegistryProvider');
  }
  return ctx;
};
