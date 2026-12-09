import React, { useState } from 'react';
import {
  Lock,
  Unlock,
  Plus,
  Edit3,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  Upload,
  Trash2,
  ArrowRight,
  Download,
  RotateCcw,
  ShieldCheck,
  FileSpreadsheet,
  CalendarPlus,
  Layers,
  X
} from 'lucide-react';
import {
  AdminEvidenceRecord,
  ContractExtension,
  ContractStatus,
  InstitutionalProjectRecord,
  PageRoute,
  ProjectSectionCategory,
  VisualPlateTheme
} from '../types';
import { useProjectsRegistry } from '../hooks/useProjectsRegistry';
import { ProjectsSubNav } from '../components/ProjectsSubNav';

interface ProjectsAdminPageProps {
  onNavigate: (route: PageRoute) => void;
  onViewProject: (slug: string) => void;
}

const CONTRACT_STATUS_OPTIONS: ContractStatus[] = [
  'Requires Execution & Service Confirmation',
  'Commencement & Execution Verification Pending',
  'Withheld — Provider Verification Required',
  'Confirmed Active',
  'Documented Institutional Engagement',
  'Completed — Moved to Experience',
  'On Hold'
];

const VISUAL_THEME_OPTIONS: { value: VisualPlateTheme; label: string }[] = [
  { value: 'cold-chain', label: 'Cold-Chain Refrigeration' },
  { value: 'hvac-ecu', label: 'Commercial & Clinical HVAC' },
  { value: 'biomedical-theatre', label: 'Biomedical & Theatre Systems' },
  { value: 'lab-ophthalmology', label: 'Laboratory & Ophthalmology' },
  { value: 'generator-power', label: 'Generator & Standby Power' },
  { value: 'laundry-systems', label: 'Hospital Laundry Equipment' },
  { value: 'solar-microgrid', label: 'Solar Hybrid & Storage' }
];

const isValidHttpOrImageDataUrl = (url: string): boolean => {
  const trimmed = url.trim();
  if (/^data:image\/(png|jpeg|jpg|webp);base64,/i.test(trimmed)) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
};

export const ProjectsAdminPage: React.FC<ProjectsAdminPageProps> = ({
  onNavigate,
  onViewProject
}) => {
  const {
    disciplines,
    projects,
    evidenceRegister,
    isAdminAuthenticated,
    isAdminConfigured,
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
  } = useProjectsRegistry();

  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<'cms' | 'evidence' | 'architecture'>('cms');
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Add discipline state
  const [newDisciplineName, setNewDisciplineName] = useState('');

  // Project editor drawer state
  const [editingProject, setEditingProject] = useState<InstitutionalProjectRecord | null>(null);
  const [scopeText, setScopeText] = useState('');
  const [respText, setRespText] = useState('');
  const [approachText, setApproachText] = useState('');
  const [capsText, setCapsText] = useState('');

  // Photo attachment modal state
  const [photoTargetId, setPhotoTargetId] = useState<string | null>(null);
  const [photoUrlInput, setPhotoUrlInput] = useState('');
  const [photoCaptionInput, setPhotoCaptionInput] = useState('');

  // Extension modal state
  const [extTargetId, setExtTargetId] = useState<string | null>(null);
  const [extRef, setExtRef] = useState('');
  const [extType, setExtType] = useState<ContractExtension['extensionType']>('Renewal');
  const [extStart, setExtStart] = useState('');
  const [extEnd, setExtEnd] = useState('');
  const [extStatus, setExtStatus] =
    useState<ContractExtension['verificationStatus']>('Pending Verification');
  const [extNotes, setExtNotes] = useState('');

  // Promote to experience modal state
  const [promoteTarget, setPromoteTarget] = useState<InstitutionalProjectRecord | null>(null);
  const [promoteDiscipline, setPromoteDiscipline] = useState('');

  // Discrepancy resolution state
  const [resolutionTargetId, setResolutionTargetId] = useState<string | null>(null);
  const [resolutionNote, setResolutionNote] = useState('');

  // Evidence creation state
  const [showNewEvidence, setShowNewEvidence] = useState(false);
  const [newEvidence, setNewEvidence] = useState<Omit<AdminEvidenceRecord, 'id'>>({
    projectId: '',
    clientInstitution: '',
    contractTitle: '',
    contractReference: '',
    agreementType: 'Contract Agreement',
    confidentialContractAmountUGX: '',
    documentDateRecorded: '',
    signatoryVerificationNote: '',
    discrepancyFlag: '',
    discrepancyResolved: true,
    internalComplianceNotes: '',
    sourceArchiveReference: 'Protected Vault Archive',
    serviceReportLogCount: 0,
    completionCertificateStatus: 'Not Applicable (Ongoing/Pending)'
  });

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!isAdminConfigured) {
      if (passcodeInput !== confirmPasscodeInput) {
        setAuthError('Passcodes do not match.');
        return;
      }
      const res = await setupAdminPasscode(passcodeInput);
      if (!res.ok) {
        setAuthError(res.error || 'Could not configure admin passcode.');
        return;
      }
      setPasscodeInput('');
      setConfirmPasscodeInput('');
      return;
    }

    const res = await unlockAdmin(passcodeInput);
    if (!res.ok) {
      setAuthError(res.error || 'Verification failed.');
      return;
    }
    setPasscodeInput('');
  };

  const openEditorForNew = () => {
    const newId = `proj-${Date.now()}`;
    const blank: InstitutionalProjectRecord = {
      id: newId,
      slug: `project-${Date.now()}`,
      sectionCategory: 'current-contract',
      clientInstitution: '',
      location: 'Kampala, Uganda',
      title: '',
      engineeringDiscipline: disciplines[0] || 'Commercial & Clinical HVAC Maintenance',
      contractReference: '',
      referenceDisclosedPublicly: true,
      verifiedCommencementDate: 'Pending written confirmation',
      verifiedEndDate: '',
      verifiedContractPeriod: '',
      status: 'Commencement & Execution Verification Pending',
      published: false,
      visualTheme: 'hvac-ecu',
      approvedPhotos: [],
      briefScope: '',
      projectOverview: '',
      backgroundAndContext: '',
      scopeOfServices: [],
      technicalResponsibilities: [],
      maintenanceApproach: [],
      capabilitiesDemonstrated: [],
      extensions: [],
      updatedAt: new Date().toISOString().slice(0, 10)
    };
    setEditingProject(blank);
    setScopeText('');
    setRespText('');
    setApproachText('');
    setCapsText('');
  };

  const openEditorForExisting = (rec: InstitutionalProjectRecord) => {
    setEditingProject({ ...rec });
    setScopeText(rec.scopeOfServices.join('\n'));
    setRespText(rec.technicalResponsibilities.join('\n'));
    setApproachText(rec.maintenanceApproach.join('\n'));
    setCapsText(rec.capabilitiesDemonstrated.join('\n'));
  };

  const handleSaveEditor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    if (!editingProject.title.trim() || !editingProject.clientInstitution.trim()) {
      setFeedbackMsg({ type: 'err', text: 'Client institution and project title are required.' });
      return;
    }
    const cleanSlug =
      editingProject.slug.trim() ||
      editingProject.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const result = saveProject({
      ...editingProject,
      slug: cleanSlug,
      scopeOfServices: scopeText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      technicalResponsibilities: respText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      maintenanceApproach: approachText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      capabilitiesDemonstrated: capsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)
    });

    if (!result.ok) {
      setFeedbackMsg({ type: 'err', text: result.error || 'Save blocked.' });
      return;
    }
    setFeedbackMsg({ type: 'ok', text: `Saved "${editingProject.title}" to project registry.` });
    setEditingProject(null);
  };

  const handleLocalImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !photoTargetId) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setFeedbackMsg({ type: 'err', text: 'Only PNG, JPEG, or WebP images are permitted.' });
      return;
    }
    if (file.size > 1500 * 1024) {
      setFeedbackMsg({ type: 'err', text: 'Please select an image smaller than 1.5 MB.' });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && isValidHttpOrImageDataUrl(reader.result)) {
        attachProjectPhoto(photoTargetId, {
          id: `photo-${Date.now()}`,
          src: reader.result,
          caption: photoCaptionInput.trim() || 'Approved project engineering photograph',
          alt: photoCaptionInput.trim() || 'Genivert engineering site photograph'
        });
        setFeedbackMsg({ type: 'ok', text: 'Approved photograph attached to project.' });
        setPhotoTargetId(null);
        setPhotoUrlInput('');
        setPhotoCaptionInput('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAttachPhotoUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoTargetId) return;
    if (!isValidHttpOrImageDataUrl(photoUrlInput)) {
      setFeedbackMsg({ type: 'err', text: 'Provide a valid https:// or http:// image URL.' });
      return;
    }
    attachProjectPhoto(photoTargetId, {
      id: `photo-${Date.now()}`,
      src: photoUrlInput.trim(),
      caption: photoCaptionInput.trim() || 'Approved project engineering photograph',
      alt: photoCaptionInput.trim() || 'Genivert engineering site photograph'
    });
    setFeedbackMsg({ type: 'ok', text: 'Approved photograph attached to project.' });
    setPhotoTargetId(null);
    setPhotoUrlInput('');
    setPhotoCaptionInput('');
  };

  const handleSaveExtension = (e: React.FormEvent) => {
    e.preventDefault();
    if (!extTargetId || !extRef.trim()) return;
    addProjectExtension(extTargetId, {
      id: `ext-${Date.now()}`,
      reference: extRef.trim(),
      extensionType: extType,
      startDate: extStart.trim(),
      endDate: extEnd.trim(),
      verificationStatus: extStatus,
      notes: extNotes.trim()
    });
    setFeedbackMsg({ type: 'ok', text: 'Extension/renewal recorded.' });
    setExtTargetId(null);
    setExtRef('');
    setExtStart('');
    setExtEnd('');
    setExtNotes('');
  };

  const handleDownloadExport = () => {
    const json = exportPublicRegistryJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'genivert-projects-public-registry.json';
    link.click();
    URL.revokeObjectURL(url);
    setFeedbackMsg({
      type: 'ok',
      text: 'Exported public projects registry JSON (confidential Evidence Register excluded).'
    });
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const res = importPublicRegistryJSON(reader.result);
        setFeedbackMsg(
          res.ok
            ? { type: 'ok', text: 'Imported public registry JSON successfully.' }
            : { type: 'err', text: res.error || 'Import failed.' }
        );
      }
    };
    reader.readAsText(file);
  };

  // LOCKED / ACCESS CONTROL SCREEN
  if (!isAdminAuthenticated) {
    return (
      <div className="bg-[#F3F5F6] min-h-screen text-[#171A1D]">
        <ProjectsSubNav activeRoute="projects-admin" onNavigate={onNavigate} />

        <section className="max-w-lg mx-auto px-4 sm:px-6 py-16">
          <div className="bg-white rounded-[10px] border border-[#E5E7E9] shadow-md p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-[8px] bg-[#171A1D] text-[#D9A441] flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#171A1D]">
                  {isAdminConfigured
                    ? 'Administrator Sign-In'
                    : 'First-Run Administrator Setup'}
                </h1>
                <p className="text-xs text-[#4B535A]">
                  Restricted to authorised Genivert Systems Limited contract administrators.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-[6px] bg-[#F3F5F6] border border-[#E5E7E9] text-xs text-[#4B535A] leading-relaxed">
              {isAdminConfigured
                ? 'Enter your configured administrator passcode to unlock contract editing, publication controls, photograph uploads, and the restricted Evidence Register.'
                : 'No administrator passcode is stored on this device yet. Create an 8+ character administrator passcode to secure this CMS workspace and protected Evidence Register.'}
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#171A1D] block">
                  Administrator Passcode
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="w-full px-3.5 py-2.5 rounded-[6px] border border-[#D9DEE2] text-sm focus:outline-none focus:border-[#C8102E]"
                />
              </div>

              {!isAdminConfigured && (
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#171A1D] block">
                    Confirm Administrator Passcode
                  </label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={confirmPasscodeInput}
                    onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                    placeholder="Re-enter passcode"
                    className="w-full px-3.5 py-2.5 rounded-[6px] border border-[#D9DEE2] text-sm focus:outline-none focus:border-[#C8102E]"
                  />
                </div>
              )}

              {authError && (
                <div className="p-3 rounded-[6px] bg-red-50 border border-red-200 text-xs font-semibold text-[#C8102E]">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                className="btn-primary w-full text-xs uppercase tracking-wider justify-center cursor-pointer"
              >
                <Unlock className="w-4 h-4" />
                <span>
                  {isAdminConfigured ? 'Unlock Contract CMS' : 'Configure & Unlock Admin Workspace'}
                </span>
              </button>
            </form>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-[#F3F5F6] min-h-screen text-[#171A1D]">
      <ProjectsSubNav activeRoute="projects-admin" onNavigate={onNavigate} />

      {/* ADMIN WORKSPACE HEADER */}
      <section className="bg-[#171A1D] text-white py-8 px-4 sm:px-6 lg:px-8 border-b border-[#2B3035]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-[#F57C00] uppercase tracking-wider">
              Genivert Governance &amp; Content Management
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              Projects CMS &amp; Protected Evidence Register
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={openEditorForNew}
              className="btn-primary text-xs uppercase tracking-wider py-2.5 px-4 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Contract / Project</span>
            </button>

            <button
              onClick={handleDownloadExport}
              className="px-3.5 py-2.5 rounded-[6px] bg-[#2B3035] hover:bg-slate-700 border border-slate-600 text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#D9A441]" />
              <span>Export Public JSON</span>
            </button>

            <button
              onClick={lockAdmin}
              className="px-3.5 py-2.5 rounded-[6px] bg-transparent hover:bg-[#C8102E] border border-slate-600 text-xs font-semibold text-slate-200 flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Lock Session</span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {feedbackMsg && (
          <div
            className={`p-4 rounded-[8px] border text-xs sm:text-sm font-medium flex items-center justify-between gap-4 ${
              feedbackMsg.type === 'ok'
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-red-50 border-red-300 text-[#C8102E]'
            }`}
          >
            <span>{feedbackMsg.text}</span>
            <button
              onClick={() => setFeedbackMsg(null)}
              className="p-1 hover:bg-black/5 rounded cursor-pointer"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* TAB SWITCHER */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D9DEE2] pb-3">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab('cms')}
              className={`px-4 py-2 rounded-[6px] text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'cms'
                  ? 'bg-[#171A1D] text-white'
                  : 'bg-white text-[#171A1D] border border-[#E5E7E9]'
              }`}
            >
              Projects &amp; Contracts CMS ({projects.length})
            </button>

            <button
              onClick={() => setActiveTab('evidence')}
              className={`px-4 py-2 rounded-[6px] text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'evidence'
                  ? 'bg-[#C8102E] text-white'
                  : 'bg-white text-[#171A1D] border border-[#E5E7E9]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Evidence Register ({evidenceRegister.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('architecture')}
              className={`px-4 py-2 rounded-[6px] text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'architecture'
                  ? 'bg-[#171A1D] text-white'
                  : 'bg-white text-[#171A1D] border border-[#E5E7E9]'
              }`}
            >
              Hosting &amp; Multi-User Sync Guide
            </button>
          </div>

          <div className="flex items-center gap-2">
            <label className="px-3 py-1.5 rounded-[6px] bg-white border border-[#E5E7E9] text-xs font-semibold text-[#171A1D] hover:border-[#C8102E] cursor-pointer">
              Import Public JSON
              <input type="file" accept="application/json" onChange={handleImportJson} className="hidden" />
            </label>
            <button
              onClick={() => {
                resetRegistryToBaseline();
                setFeedbackMsg({ type: 'ok', text: 'Reset workspace to verified initial records.' });
              }}
              className="px-3 py-1.5 rounded-[6px] bg-white border border-[#E5E7E9] text-xs font-semibold text-[#4B535A] hover:text-[#C8102E] flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Baseline</span>
            </button>
          </div>
        </div>

        {/* TAB 1: PROJECTS & CONTRACTS CMS */}
        {activeTab === 'cms' && (
          <div className="space-y-6">
            {/* Discipline Management Bar */}
            <div className="bg-white rounded-[8px] border border-[#E5E7E9] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-bold text-[#171A1D] flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-[#F57C00]" />
                  <span>Engineering Disciplines ({disciplines.length})</span>
                </div>
                <p className="text-xs text-[#4B535A]">
                  Used to categorize Current Contracts and organize Selected Institutional Experience.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newDisciplineName}
                  onChange={(e) => setNewDisciplineName(e.target.value)}
                  placeholder="Add new engineering discipline..."
                  className="px-3 py-2 rounded-[6px] border border-[#D9DEE2] text-xs w-64"
                />
                <button
                  onClick={() => {
                    if (addDiscipline(newDisciplineName)) {
                      setFeedbackMsg({
                        type: 'ok',
                        text: `Added discipline "${newDisciplineName.trim()}".`
                      });
                      setNewDisciplineName('');
                    }
                  }}
                  className="px-3.5 py-2 rounded-[6px] bg-[#171A1D] text-white text-xs font-semibold cursor-pointer"
                >
                  Add Discipline
                </button>
              </div>
            </div>

            {/* Records Table/Cards */}
            <div className="space-y-4">
              {projects.map((rec) => (
                <div
                  key={rec.id}
                  className="bg-white rounded-[8px] border border-[#E5E7E9] p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#4B535A]">
                        <span className="font-bold uppercase text-[#C8102E]">
                          {rec.sectionCategory.replace('-', ' ')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{rec.clientInstitution}</span>
                        <span aria-hidden="true">·</span>
                        <span>{rec.engineeringDiscipline}</span>
                        {rec.contractReference && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono text-[#171A1D]">{rec.contractReference}</span>
                          </>
                        )}
                      </div>

                      <h3 className="text-lg font-bold text-[#171A1D]">{rec.title}</h3>

                      <div className="flex flex-wrap gap-4 text-xs text-[#4B535A]">
                        <span>Commencement: {rec.verifiedCommencementDate}</span>
                        <span>Period: {rec.verifiedContractPeriod}</span>
                        <span>Photos attached: {rec.approvedPhotos.length}</span>
                        <span>Extensions: {rec.extensions.length}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          const res = togglePublishProject(rec.id, !rec.published);
                          if (!res.ok) {
                            setFeedbackMsg({ type: 'err', text: res.error || 'Action blocked.' });
                          } else {
                            setFeedbackMsg({
                              type: 'ok',
                              text: rec.published
                                ? `"${rec.title}" unpublished from public site.`
                                : `"${rec.title}" published.`
                            });
                          }
                        }}
                        className={`px-3 py-1.5 rounded-[6px] text-xs font-semibold border flex items-center gap-1.5 cursor-pointer ${
                          rec.published
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                            : 'bg-slate-100 border-slate-300 text-slate-700'
                        }`}
                      >
                        {rec.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        <span>{rec.published ? 'Published' : 'Unpublished'}</span>
                      </button>

                      <button
                        onClick={() => openEditorForExisting(rec)}
                        className="px-3 py-1.5 rounded-[6px] bg-white border border-[#D9DEE2] hover:border-[#C8102E] text-xs font-semibold text-[#171A1D] flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={() => setPhotoTargetId(rec.id)}
                        className="px-3 py-1.5 rounded-[6px] bg-white border border-[#D9DEE2] hover:border-[#F57C00] text-xs font-semibold text-[#171A1D] flex items-center gap-1 cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>Photo</span>
                      </button>

                      <button
                        onClick={() => setExtTargetId(rec.id)}
                        className="px-3 py-1.5 rounded-[6px] bg-white border border-[#D9DEE2] hover:border-[#D9A441] text-xs font-semibold text-[#171A1D] flex items-center gap-1 cursor-pointer"
                      >
                        <CalendarPlus className="w-3.5 h-3.5" />
                        <span>Extension</span>
                      </button>

                      {rec.sectionCategory === 'current-contract' && !rec.requiresProviderResolution && (
                        <button
                          onClick={() => {
                            setPromoteTarget(rec);
                            setPromoteDiscipline(rec.engineeringDiscipline);
                          }}
                          className="px-3 py-1.5 rounded-[6px] bg-[#171A1D] text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <ArrowRight className="w-3.5 h-3.5 text-[#F57C00]" />
                          <span>Move to Experience</span>
                        </button>
                      )}

                      {rec.published && !rec.requiresProviderResolution && (
                        <button
                          onClick={() => onViewProject(rec.slug)}
                          className="px-3 py-1.5 rounded-[6px] text-xs font-semibold text-[#C8102E] hover:underline cursor-pointer"
                        >
                          Preview
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Provider Discrepancy Blocker Alert */}
                  {rec.requiresProviderResolution && (
                    <div className="p-4 rounded-[6px] bg-amber-50 border border-amber-300 flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div className="flex items-start gap-2.5 text-xs text-amber-950">
                        <AlertTriangle className="w-4 h-4 text-[#C8102E] shrink-0 mt-0.5" />
                        <div>
                          <strong>Publication Guard Active:</strong> Addendum No. 1 contains an unresolved provider-name discrepancy between Genivert Systems Ltd and MS. Brivid (U) Ltd. Publishing is disabled until formally resolved.
                        </div>
                      </div>
                      <button
                        onClick={() => setResolutionTargetId(rec.id)}
                        className="px-3.5 py-2 rounded-[6px] bg-[#C8102E] text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Record Formal Resolution
                      </button>
                    </div>
                  )}

                  {/* Quick Status Selector & Photo Thumbnails */}
                  <div className="pt-3 border-t border-[#E5E7E9] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold text-[#4B535A]">Status:</span>
                      <select
                        value={rec.status}
                        onChange={(e) => updateProjectStatus(rec.id, e.target.value as ContractStatus)}
                        className="px-2.5 py-1.5 rounded-[6px] border border-[#D9DEE2] text-xs bg-white text-[#171A1D]"
                      >
                        {CONTRACT_STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    {rec.approvedPhotos.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {rec.approvedPhotos.map((ph) => (
                          <div
                            key={ph.id}
                            className="flex items-center gap-2 bg-[#F3F5F6] border border-[#E5E7E9] rounded-[6px] px-2 py-1 text-xs"
                          >
                            <img
                              src={ph.src}
                              alt={ph.alt}
                              className="w-8 h-6 object-cover rounded-[3px]"
                            />
                            <span className="max-w-[140px] truncate">{ph.caption}</span>
                            <button
                              onClick={() => removeProjectPhoto(rec.id, ph.id)}
                              className="text-slate-500 hover:text-[#C8102E] cursor-pointer"
                              aria-label="Remove photograph"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: ADMINISTRATOR-ONLY EVIDENCE REGISTER */}
        {activeTab === 'evidence' && (
          <div className="space-y-6">
            <div className="bg-[#171A1D] text-white rounded-[8px] border border-[#2B3035] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-bold text-[#D9A441] uppercase tracking-wider flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Confidential Compliance Vault — Strictly Non-Public</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
                  Stores recorded contract sums, original agreement cross-references, addendum discrepancy flags, completion certificates, and service report counts. Handwritten signatures, institutional seals, and personal telephone numbers are intentionally redacted from display.
                </p>
              </div>
              <button
                onClick={() => setShowNewEvidence((prev) => !prev)}
                className="btn-solar text-xs uppercase tracking-wider py-2.5 px-4 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Log Evidence Record</span>
              </button>
            </div>

            {showNewEvidence && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  addEvidenceRecord({
                    ...newEvidence,
                    id: `ev-${Date.now()}`
                  });
                  setShowNewEvidence(false);
                  setFeedbackMsg({ type: 'ok', text: 'Evidence register entry logged.' });
                }}
                className="bg-white rounded-[8px] border border-[#E5E7E9] p-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs"
              >
                <input
                  required
                  placeholder="Client Institution"
                  value={newEvidence.clientInstitution}
                  onChange={(e) =>
                    setNewEvidence({ ...newEvidence, clientInstitution: e.target.value })
                  }
                  className="px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
                <input
                  required
                  placeholder="Contract / Document Title"
                  value={newEvidence.contractTitle}
                  onChange={(e) =>
                    setNewEvidence({ ...newEvidence, contractTitle: e.target.value })
                  }
                  className="px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
                <input
                  required
                  placeholder="Reference Number"
                  value={newEvidence.contractReference}
                  onChange={(e) =>
                    setNewEvidence({ ...newEvidence, contractReference: e.target.value })
                  }
                  className="px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
                <input
                  placeholder="Confidential Amount (UGX)"
                  value={newEvidence.confidentialContractAmountUGX}
                  onChange={(e) =>
                    setNewEvidence({
                      ...newEvidence,
                      confidentialContractAmountUGX: e.target.value
                    })
                  }
                  className="px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
                <input
                  placeholder="Recorded Date"
                  value={newEvidence.documentDateRecorded}
                  onChange={(e) =>
                    setNewEvidence({ ...newEvidence, documentDateRecorded: e.target.value })
                  }
                  className="px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
                <select
                  value={newEvidence.agreementType}
                  onChange={(e) =>
                    setNewEvidence({
                      ...newEvidence,
                      agreementType: e.target.value as AdminEvidenceRecord['agreementType']
                    })
                  }
                  className="px-3 py-2 rounded-[6px] border border-[#D9DEE2] bg-white"
                >
                  <option value="Contract Agreement">Contract Agreement</option>
                  <option value="Framework Contract">Framework Contract</option>
                  <option value="Addendum">Addendum</option>
                  <option value="Completion Certificate">Completion Certificate</option>
                  <option value="Service Report">Service Report</option>
                </select>
                <input
                  placeholder="Compliance Notes / Discrepancy"
                  value={newEvidence.internalComplianceNotes}
                  onChange={(e) =>
                    setNewEvidence({ ...newEvidence, internalComplianceNotes: e.target.value })
                  }
                  className="md:col-span-2 px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
                <button
                  type="submit"
                  className="btn-primary text-xs justify-center py-2 cursor-pointer"
                >
                  Save Confidential Record
                </button>
              </form>
            )}

            <div className="space-y-3">
              {evidenceRegister.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-white rounded-[8px] border border-[#E5E7E9] p-5 space-y-3 text-xs"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2 text-[#4B535A]">
                        <span className="font-bold text-[#C8102E]">{ev.agreementType}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono font-semibold text-[#171A1D]">
                          {ev.contractReference}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{ev.sourceArchiveReference}</span>
                      </div>
                      <h3 className="text-base font-bold text-[#171A1D]">
                        {ev.clientInstitution} — {ev.contractTitle}
                      </h3>
                    </div>

                    <div className="font-mono font-bold text-sm text-[#171A1D] tabular-nums bg-[#F3F5F6] px-3 py-1.5 rounded-[6px] border border-[#E5E7E9]">
                      {ev.confidentialContractAmountUGX}
                    </div>
                  </div>

                  {ev.discrepancyFlag && !ev.discrepancyResolved && (
                    <div className="p-3 rounded-[6px] bg-amber-50 border border-amber-300 text-amber-950 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-[#C8102E] shrink-0 mt-0.5" />
                      <span>
                        <strong>Discrepancy Flag:</strong> {ev.discrepancyFlag}
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-[#E5E7E9] text-[#4B535A]">
                    <div>
                      <span className="font-semibold text-[#171A1D] block">Recorded Date</span>
                      <span>{ev.documentDateRecorded}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#171A1D] block">Completion Certificate</span>
                      <select
                        value={ev.completionCertificateStatus}
                        onChange={(e) =>
                          updateEvidenceRecord({
                            ...ev,
                            completionCertificateStatus:
                              e.target.value as AdminEvidenceRecord['completionCertificateStatus']
                          })
                        }
                        className="mt-0.5 px-2 py-1 rounded border border-[#D9DEE2] bg-white text-[#171A1D]"
                      >
                        <option value="On File">On File</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Not Applicable (Ongoing/Pending)">
                          Not Applicable (Ongoing/Pending)
                        </option>
                      </select>
                    </div>
                    <div>
                      <span className="font-semibold text-[#171A1D] block">
                        Logged Service Reports
                      </span>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="font-mono font-bold text-[#171A1D] tabular-nums">
                          {ev.serviceReportLogCount}
                        </span>
                        <button
                          onClick={() =>
                            updateEvidenceRecord({
                              ...ev,
                              serviceReportLogCount: ev.serviceReportLogCount + 1
                            })
                          }
                          className="px-2 py-0.5 rounded bg-[#F3F5F6] border border-[#D9DEE2] hover:border-[#C8102E] text-[11px] font-semibold cursor-pointer"
                        >
                          +1 Log
                        </button>
                      </div>
                    </div>
                  </div>

                  <p className="text-[#4B535A]">
                    <strong className="text-[#171A1D]">Compliance Note:</strong>{' '}
                    {ev.internalComplianceNotes}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: HOSTING & MULTI-USER CMS PROPOSAL */}
        {activeTab === 'architecture' && (
          <div className="bg-white rounded-[10px] border border-[#E5E7E9] p-6 sm:p-8 space-y-6 text-sm">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#C8102E] uppercase tracking-wider flex items-center gap-1.5">
                <FileSpreadsheet className="w-4 h-4" />
                <span>Recommended Content Management Architecture (Netlify + Vite Stack)</span>
              </div>
              <h2 className="text-xl font-bold text-[#171A1D]">
                Updating Contracts &amp; Projects Without Rewriting the Website
              </h2>
              <p className="text-[#4B535A] leading-relaxed">
                This website runs as a static React + TypeScript + Vite bundle hosted on Netlify with zero backend database currently attached. To give Genivert administrators immediate control while staying compatible with Netlify hosting:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#F3F5F6] rounded-[8px] border border-[#E5E7E9] p-5 space-y-2">
                <h3 className="font-bold text-[#171A1D] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D32]" />
                  <span>Option A (Live Now): Built-In Admin CMS + JSON Sync</span>
                </h3>
                <p className="text-xs text-[#4B535A] leading-relaxed">
                  Edit contracts, attach approved photographs, toggle publication status, and promote projects directly in this protected workspace. Changes reflect immediately in preview, and <strong>Export Public JSON</strong> exports only sanitized public data (never the confidential Evidence Register) for version-controlled updates.
                </p>
              </div>

              <div className="bg-[#F3F5F6] rounded-[8px] border border-[#E5E7E9] p-5 space-y-2">
                <h3 className="font-bold text-[#171A1D] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#F57C00]" />
                  <span>Option B (Next Step for Multi-Admin Teams): Netlify Identity + Git CMS or Firebase</span>
                </h3>
                <p className="text-xs text-[#4B535A] leading-relaxed">
                  For multi-device team collaboration without touching code: enable <strong>Netlify Identity + Decap CMS</strong> (writing directly to a JSON data file in Git and auto-redeploying Netlify) OR provision <strong>Firebase Auth + Firestore</strong> so public project collections update globally in real time while confidential contract PDFs and pricing stay restricted in a private admin-only collection.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* PROJECT CREATE / EDIT MODAL */}
      {editingProject && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveEditor}
            className="bg-white rounded-[10px] max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-4 border border-[#E5E7E9]"
          >
            <div className="flex items-center justify-between border-b border-[#E5E7E9] pb-3">
              <h2 className="text-lg font-bold text-[#171A1D]">
                Edit Project / Contract Record
              </h2>
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="p-1.5 hover:bg-[#F3F5F6] rounded cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-semibold block mb-1">Section Category</label>
                <select
                  value={editingProject.sectionCategory}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      sectionCategory: e.target.value as ProjectSectionCategory
                    })
                  }
                  className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2] bg-white"
                >
                  <option value="current-contract">Current Contracts</option>
                  <option value="institutional-experience">Selected Institutional Experience</option>
                  <option value="completed-project">Completed Projects</option>
                </select>
              </div>

              <div>
                <label className="font-semibold block mb-1">Engineering Discipline</label>
                <select
                  value={editingProject.engineeringDiscipline}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      engineeringDiscipline: e.target.value
                    })
                  }
                  className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2] bg-white"
                >
                  {disciplines.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-semibold block mb-1">Client Institution *</label>
                <input
                  required
                  value={editingProject.clientInstitution}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, clientInstitution: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1">Location</label>
                <input
                  value={editingProject.location}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, location: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="font-semibold block mb-1">Contract / Project Title *</label>
                <input
                  required
                  value={editingProject.title}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, title: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1">Contract Reference</label>
                <input
                  value={editingProject.contractReference}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, contractReference: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
              </div>

              <div className="flex items-center gap-2 pt-5">
                <input
                  id="public-ref-toggle"
                  type="checkbox"
                  checked={editingProject.referenceDisclosedPublicly}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      referenceDisclosedPublicly: e.target.checked
                    })
                  }
                />
                <label htmlFor="public-ref-toggle" className="font-semibold">
                  Approved for public reference disclosure
                </label>
              </div>

              <div>
                <label className="font-semibold block mb-1">Verified Commencement Date</label>
                <input
                  value={editingProject.verifiedCommencementDate}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      verifiedCommencementDate: e.target.value
                    })
                  }
                  className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1">Verified Contract Period</label>
                <input
                  value={editingProject.verifiedContractPeriod}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      verifiedContractPeriod: e.target.value
                    })
                  }
                  className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1">Verified End Date</label>
                <input
                  value={editingProject.verifiedEndDate || ''}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      verifiedEndDate: e.target.value
                    })
                  }
                  className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1">Engineering Visual Theme</label>
                <select
                  value={editingProject.visualTheme}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      visualTheme: e.target.value as VisualPlateTheme
                    })
                  }
                  className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2] bg-white"
                >
                  {VISUAL_THEME_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="font-semibold block mb-1">Brief Card Scope Summary</label>
                <textarea
                  rows={2}
                  value={editingProject.briefScope}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, briefScope: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="font-semibold block mb-1">01. Project Overview</label>
                <textarea
                  rows={3}
                  value={editingProject.projectOverview}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, projectOverview: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="font-semibold block mb-1">03. Background &amp; Operational Context</label>
                <textarea
                  rows={2}
                  value={editingProject.backgroundAndContext}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      backgroundAndContext: e.target.value
                    })
                  }
                  className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1">04. Scope of Services (one per line)</label>
                <textarea
                  rows={3}
                  value={scopeText}
                  onChange={(e) => setScopeText(e.target.value)}
                  className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1">05. Technical Responsibilities (one per line)</label>
                <textarea
                  rows={3}
                  value={respText}
                  onChange={(e) => setRespText(e.target.value)}
                  className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1">06. Maintenance Approach (one per line)</label>
                <textarea
                  rows={3}
                  value={approachText}
                  onChange={(e) => setApproachText(e.target.value)}
                  className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1">09. Capabilities Demonstrated (one per line)</label>
                <textarea
                  rows={3}
                  value={capsText}
                  onChange={(e) => setCapsText(e.target.value)}
                  className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5E7E9] flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="px-4 py-2 rounded-[6px] text-xs font-semibold text-[#4B535A] hover:bg-[#F3F5F6] cursor-pointer"
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary text-xs py-2.5 px-5 cursor-pointer">
                Save Project Record
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ATTACH PHOTOGRAPH MODAL */}
      {photoTargetId && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-[10px] max-w-md w-full p-6 space-y-4 border border-[#E5E7E9]">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#171A1D]">
                Attach Approved Photograph
              </h3>
              <button
                onClick={() => setPhotoTargetId(null)}
                className="p-1 hover:bg-[#F3F5F6] rounded cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold block mb-1">Photograph Caption / Description</label>
                <input
                  value={photoCaptionInput}
                  onChange={(e) => setPhotoCaptionInput(e.target.value)}
                  placeholder="e.g. Preventive chiller inspection in plant room"
                  className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
              </div>

              <div className="p-3 bg-[#F3F5F6] rounded-[6px] border border-[#E5E7E9] space-y-2">
                <label className="font-semibold block">Upload Approved Image (PNG/JPEG/WebP, max 1.5MB)</label>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleLocalImageUpload}
                  className="w-full text-xs"
                />
              </div>

              <form onSubmit={handleAttachPhotoUrl} className="space-y-2 pt-2 border-t border-[#E5E7E9]">
                <label className="font-semibold block">Or Attach Approved HTTPS Image URL</label>
                <input
                  type="url"
                  value={photoUrlInput}
                  onChange={(e) => setPhotoUrlInput(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
                />
                <button type="submit" className="btn-primary w-full text-xs justify-center py-2.5 cursor-pointer">
                  Attach URL Photograph
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ADD EXTENSION / RENEWAL MODAL */}
      {extTargetId && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveExtension}
            className="bg-white rounded-[10px] max-w-md w-full p-6 space-y-4 border border-[#E5E7E9] text-xs"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#171A1D]">
                Record Contract Extension / Renewal
              </h3>
              <button
                type="button"
                onClick={() => setExtTargetId(null)}
                className="p-1 hover:bg-[#F3F5F6] rounded cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <input
              required
              placeholder="Extension / Addendum Reference"
              value={extRef}
              onChange={(e) => setExtRef(e.target.value)}
              className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
            />

            <select
              value={extType}
              onChange={(e) =>
                setExtType(e.target.value as ContractExtension['extensionType'])
              }
              className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2] bg-white"
            >
              <option value="Renewal">Renewal</option>
              <option value="Addendum">Addendum</option>
              <option value="Scope Variation">Scope Variation</option>
            </select>

            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Start Date"
                value={extStart}
                onChange={(e) => setExtStart(e.target.value)}
                className="px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
              />
              <input
                placeholder="New End Date"
                value={extEnd}
                onChange={(e) => setExtEnd(e.target.value)}
                className="px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
              />
            </div>

            <select
              value={extStatus}
              onChange={(e) =>
                setExtStatus(e.target.value as ContractExtension['verificationStatus'])
              }
              className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2] bg-white"
            >
              <option value="Pending Verification">Pending Verification</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Withheld — Discrepancy Unresolved">
                Withheld — Discrepancy Unresolved
              </option>
            </select>

            <textarea
              rows={2}
              placeholder="Governance / Verification Notes"
              value={extNotes}
              onChange={(e) => setExtNotes(e.target.value)}
              className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
            />

            <button type="submit" className="btn-primary w-full text-xs justify-center py-2.5 cursor-pointer">
              Save Extension Record
            </button>
          </form>
        </div>
      )}

      {/* MOVE TO SELECTED INSTITUTIONAL EXPERIENCE MODAL */}
      {promoteTarget && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-[10px] max-w-md w-full p-6 space-y-4 border border-[#E5E7E9] text-xs">
            <h3 className="text-base font-bold text-[#171A1D]">
              Move Contract to Selected Institutional Experience
            </h3>
            <p className="text-[#4B535A]">
              Confirm the engineering discipline under which <strong>{promoteTarget.title}</strong> will appear:
            </p>
            <select
              value={promoteDiscipline}
              onChange={(e) => setPromoteDiscipline(e.target.value)}
              className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2] bg-white"
            >
              {disciplines.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setPromoteTarget(null)}
                className="px-4 py-2 rounded-[6px] text-[#4B535A] hover:bg-[#F3F5F6] cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  moveCompletedToExperience(promoteTarget.id, promoteDiscipline);
                  setFeedbackMsg({
                    type: 'ok',
                    text: `Moved "${promoteTarget.title}" to Selected Institutional Experience.`
                  });
                  setPromoteTarget(null);
                }}
                className="btn-primary text-xs py-2 px-4 cursor-pointer"
              >
                Confirm Move
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FORMAL PROVIDER DISCREPANCY RESOLUTION MODAL */}
      {resolutionTargetId && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-[10px] max-w-md w-full p-6 space-y-4 border border-[#E5E7E9] text-xs">
            <h3 className="text-base font-bold text-[#171A1D]">
              Record Formal Provider-Name Resolution
            </h3>
            <p className="text-[#4B535A] leading-relaxed">
              Confirm that written rectification has been obtained from the client institution clarifying Genivert Systems Limited as the sole contracted service provider before unblocking publication controls.
            </p>
            <textarea
              rows={3}
              required
              value={resolutionNote}
              onChange={(e) => setResolutionNote(e.target.value)}
              placeholder="Enter written rectification memo reference & verified commencement date..."
              className="w-full px-3 py-2 rounded-[6px] border border-[#D9DEE2]"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setResolutionTargetId(null)}
                className="px-4 py-2 rounded-[6px] text-[#4B535A] hover:bg-[#F3F5F6] cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (!resolutionNote.trim()) return;
                  resolveProviderDiscrepancy(resolutionTargetId, resolutionNote.trim());
                  setFeedbackMsg({
                    type: 'ok',
                    text: 'Discrepancy marked resolved. Record remains unpublished until explicitly toggled Published.'
                  });
                  setResolutionTargetId(null);
                  setResolutionNote('');
                }}
                className="btn-primary text-xs py-2 px-4 cursor-pointer"
              >
                Confirm Formal Resolution
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
