import { useCallback, useEffect, useState, type FormEvent } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  CloudUpload,
  Copy,
  ExternalLink,
  FileText,
  FolderOpen,
  HardDrive,
  Loader2,
  LogOut,
  Pin,
  RefreshCw,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  getCachedDriveAccessToken,
  listGoogleDriveFiles,
  savePortfolioSummaryToDrive,
  signInWithGoogleDrive,
  signOutFromGoogleDrive,
  subscribeToAuthState,
} from '../services/driveService';
import {
  buildRecruiterOneLinkPacket,
  formatDriveFileSize,
  formatDriveModifiedDate,
  getDriveMimeBadge,
  type DriveFileCategory,
  type DriveFileItem,
} from '../utils/driveHelpers';
import { buildPlainTextProfileSummary } from '../utils/portfolioLogic';
import { Reveal3D } from './Reveal3D';
import { TiltCard3D } from './TiltCard3D';

const CATEGORY_TABS: Array<{ id: DriveFileCategory; label: string }> = [
  { id: 'all', label: 'All Files' },
  { id: 'pdf', label: 'Resumes & PDFs' },
  { id: 'docs', label: 'Docs & Notes' },
  { id: 'images', label: 'Certificates' },
];

const DEFAULT_EXPORT_FILENAME = 'Athota_Sridhara_Chakravarthy_Portfolio_2026.md';

function GoogleGMark() {
  return (
    <svg
      className="h-[18px] w-[18px] shrink-0"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export function DriveVaultSection() {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(() =>
    getCachedDriveAccessToken()
  );
  const [authLoading, setAuthLoading] = useState(false);
  const [filesLoading, setFilesLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [category, setCategory] = useState<DriveFileCategory>('all');
  const [searchInput, setSearchInput] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [files, setFiles] = useState<DriveFileItem[]>([]);
  const [pinnedFile, setPinnedFile] = useState<DriveFileItem | null>(null);
  const [copiedPacket, setCopiedPacket] = useState(false);

  // Explicit confirmation dialog state before creating any file in Google Drive
  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);
  const [exportFileName, setExportFileName] = useState(DEFAULT_EXPORT_FILENAME);
  const [savingToDrive, setSavingToDrive] = useState(false);
  const [savedDriveFile, setSavedDriveFile] = useState<DriveFileItem | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToAuthState((nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setAccessToken(null);
        setFiles([]);
        setPinnedFile(null);
        setSavedDriveFile(null);
      } else {
        setAccessToken(getCachedDriveAccessToken());
      }
    });
    return unsubscribe;
  }, []);

  const fetchFiles = useCallback(
    async (token: string, queryText: string, activeCategory: DriveFileCategory) => {
      setFilesLoading(true);
      setErrorMessage(null);
      try {
        const items = await listGoogleDriveFiles({
          accessToken: token,
          searchTerm: queryText,
          category: activeCategory,
          pageSize: 12,
        });
        setFiles(items);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to load Drive files.';
        if (msg === 'DRIVE_TOKEN_EXPIRED') {
          setAccessToken(null);
          setErrorMessage(
            'Your Google Drive session expired. Sign in again to refresh access.'
          );
        } else {
          setErrorMessage(msg);
        }
      } finally {
        setFilesLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (!accessToken) return;
    void fetchFiles(accessToken, appliedSearch, category);
  }, [accessToken, appliedSearch, category, fetchFiles]);

  const handleGoogleSignIn = async () => {
    setAuthLoading(true);
    setErrorMessage(null);
    try {
      const result = await signInWithGoogleDrive();
      setUser(result.user);
      setAccessToken(result.accessToken);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Google sign-in was cancelled or blocked.';
      setErrorMessage(message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    setErrorMessage(null);
    try {
      await signOutFromGoogleDrive();
      setUser(null);
      setAccessToken(null);
      setFiles([]);
      setPinnedFile(null);
      setSavedDriveFile(null);
    } catch {
      setErrorMessage('Could not sign out cleanly. Please refresh the page.');
    }
  };

  const handleSearchSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAppliedSearch(searchInput.trim());
  };

  const handleConfirmSaveToDrive = async () => {
    if (!accessToken) return;
    setSavingToDrive(true);
    setErrorMessage(null);
    try {
      const created = await savePortfolioSummaryToDrive({
        accessToken,
        fileName: exportFileName.trim() || DEFAULT_EXPORT_FILENAME,
        content: buildPlainTextProfileSummary(),
      });
      setSavedDriveFile(created);
      setConfirmSaveOpen(false);
      void fetchFiles(accessToken, appliedSearch, category);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Failed to save file to Google Drive.';
      if (msg === 'DRIVE_TOKEN_EXPIRED') {
        setAccessToken(null);
        setConfirmSaveOpen(false);
        setErrorMessage(
          'Your Google Drive session expired. Please sign in again before saving.'
        );
      } else {
        setErrorMessage(msg);
      }
    } finally {
      setSavingToDrive(false);
    }
  };

  const handleCopySharePacket = async () => {
    try {
      const text = buildRecruiterOneLinkPacket({
        portfolioUrl: window.location.href,
        pinnedDriveFile: pinnedFile,
        candidateName: PROFILE.fullName,
      });
      await navigator.clipboard.writeText(text);
      setCopiedPacket(true);
      window.setTimeout(() => setCopiedPacket(false), 2400);
    } catch {
      setCopiedPacket(false);
    }
  };

  return (
    <section id="drive-vault" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal3D>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold text-[#38BDF8]">
                Google Drive Workspace
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Resume &amp; Portfolio Drive Vault
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                Connect your Google Drive to browse resumes, transcripts, and
                certificates, pin a Drive link alongside this portfolio URL, or
                save a structured recruiter brief directly into My Drive.
              </p>
            </div>

            {user && (
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-200">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span className="max-w-[200px] truncate font-mono">
                    {user.email ?? user.displayName ?? 'Connected Account'}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-[#F87171]/60 hover:text-white cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </Reveal3D>

        <Reveal3D delay={0.08} className="mt-8">
          <TiltCard3D
            maxTilt={2}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl shadow-[0_20px_50px_rgba(2,6,23,0.5)] sm:p-8"
          >
            {/* Error banner */}
            {errorMessage && (
              <div
                role="alert"
                className="mb-6 flex items-start gap-3 rounded-xl border border-[#F87171]/35 bg-[#F87171]/10 p-4 text-xs text-[#FECACA]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F87171]" />
                <p className="flex-1 leading-relaxed">{errorMessage}</p>
                <button
                  type="button"
                  onClick={() => setErrorMessage(null)}
                  aria-label="Dismiss error"
                  className="text-slate-300 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Saved confirmation banner */}
            {savedDriveFile && (
              <div
                role="status"
                className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 p-4 text-xs text-[#E0F2FE]"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <span>
                    Saved <strong className="text-white">{savedDriveFile.name}</strong> to your Google Drive.
                  </span>
                </div>
                {savedDriveFile.webViewLink && (
                  <a
                    href={savedDriveFile.webViewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#38BDF8] px-3 py-1.5 font-semibold text-[#090D16] hover:brightness-110"
                  >
                    <span>Open in Drive</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}

            {/* State 1: Signed out OR session needs fresh in-memory Drive token */}
            {!accessToken ? (
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-lg border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#BAE6FD]">
                    <HardDrive className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                    <span>
                      {user
                        ? 'Reconnect Drive Access'
                        : 'Private Client-Side Drive Session'}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-white sm:text-2xl">
                    {user
                      ? 'Refresh Google Drive access for this tab'
                      : 'Sign in to access your Resume & Certificates in Google Drive'}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    Your Drive access token stays strictly in browser memory for
                    this session and is cleared on sign-out. Nothing is written
                    to Google Drive without your explicit confirmation.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {/* Official Sign in with Google button styling */}
                    <button
                      type="button"
                      onClick={handleGoogleSignIn}
                      disabled={authLoading}
                      data-testid="google-drive-signin-btn"
                      className="inline-flex h-11 items-center justify-center gap-3 rounded-lg border border-[#747775] bg-white px-4 text-sm font-medium text-[#1F1F1F] shadow-sm transition-all hover:bg-[#F8FAFC] disabled:opacity-65 cursor-pointer"
                    >
                      {authLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin text-[#4285F4]" />
                      ) : (
                        <GoogleGMark />
                      )}
                      <span>
                        {user
                          ? 'Reconnect with Google'
                          : 'Sign in with Google'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopySharePacket}
                      className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 text-xs font-semibold text-slate-200 transition-colors hover:border-[#38BDF8]/60 hover:text-white cursor-pointer"
                    >
                      {copiedPacket ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#38BDF8]" />
                          <span>Portfolio Link Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#38BDF8]" />
                          <span>Copy Portfolio URL for Resume</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                  <div className="rounded-xl border border-white/10 bg-[#0B1222]/85 p-4">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-white">
                      <FolderOpen className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                      <span>Browse Resumes &amp; Certificates</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      Search PDFs, Docs, and certificate images directly from
                      your Drive and pin a live link for HR review.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#0B1222]/85 p-4">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-white">
                      <CloudUpload className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
                      <span>Export Portfolio Brief to Drive</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      Save a clean Markdown dossier of projects, internships,
                      and skills into My Drive with confirmation first.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              /* State 2: Authenticated Drive workspace */
              <div className="space-y-6">
                {/* Top toolbar: search + filter + Save to Drive CTA */}
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <form
                    onSubmit={handleSearchSubmit}
                    className="flex flex-1 flex-wrap items-center gap-2.5"
                  >
                    <div className="relative min-w-[220px] flex-1">
                      <Search
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        placeholder="Search your Drive (e.g. Resume, Certificate, BTech)..."
                        aria-label="Search Google Drive files"
                        className="h-10 w-full rounded-xl border border-white/12 bg-[#0B1222]/90 pl-10 pr-3.5 text-xs text-white placeholder:text-slate-500 focus:border-[#38BDF8]/65 focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.05] px-4 text-xs font-semibold text-white transition-colors hover:border-[#38BDF8]/60 cursor-pointer"
                    >
                      Search
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        void fetchFiles(accessToken, appliedSearch, category)
                      }
                      aria-label="Refresh Google Drive files"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 transition-colors hover:border-[#38BDF8]/60 hover:text-white cursor-pointer"
                    >
                      <RefreshCw
                        className={`h-4 w-4 ${filesLoading ? 'animate-spin text-[#38BDF8]' : ''}`}
                      />
                    </button>
                  </form>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setConfirmSaveOpen(true)}
                      className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-4 text-xs font-semibold text-[#090D16] shadow-[0_0_20px_rgba(56,189,248,0.25)] transition-all hover:brightness-110 whitespace-nowrap cursor-pointer"
                    >
                      <CloudUpload className="h-4 w-4" aria-hidden="true" />
                      <span>Save Portfolio Brief to Drive</span>
                    </button>
                  </div>
                </div>

                {/* Category tabs */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {CATEGORY_TABS.map((tab) => {
                      const active = category === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setCategory(tab.id)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'border border-[#38BDF8]/50 bg-[#38BDF8]/15 text-white'
                              : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleCopySharePacket}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#38BDF8]/55 hover:text-white cursor-pointer"
                  >
                    {copiedPacket ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#38BDF8]" />
                        <span>Share Packet Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#818CF8]" />
                        <span>
                          {pinnedFile
                            ? 'Copy Portfolio + Pinned Resume Link'
                            : 'Copy Portfolio Link'}
                        </span>
                      </>
                    )}
                  </button>
                </div>

                {/* Pinned Resume / Document Banner */}
                {pinnedFile && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#818CF8]/35 bg-[#818CF8]/10 px-4 py-3 text-xs">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Pin className="h-4 w-4 shrink-0 text-[#818CF8]" />
                      <span className="truncate text-slate-100">
                        Pinned for HR Share:{' '}
                        <strong className="text-white">{pinnedFile.name}</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {pinnedFile.webViewLink && (
                        <a
                          href={pinnedFile.webViewLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[#38BDF8] hover:underline"
                        >
                          Open ↗
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setPinnedFile(null)}
                        className="text-slate-400 hover:text-white cursor-pointer"
                      >
                        Unpin
                      </button>
                    </div>
                  </div>
                )}

                {/* Drive File Grid */}
                {filesLoading ? (
                  <div className="flex items-center justify-center gap-3 py-12 text-sm text-slate-300">
                    <Loader2 className="h-5 w-5 animate-spin text-[#38BDF8]" />
                    <span>Loading files from Google Drive...</span>
                  </div>
                ) : files.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-white/15 bg-[#0B1222]/60 py-10 text-center">
                    <FileText className="mx-auto h-7 w-7 text-slate-500" />
                    <p className="mt-2 text-sm font-medium text-slate-200">
                      No matching files found in Google Drive
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Try switching categories, clearing your search, or saving
                      your portfolio brief directly to Drive.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {files.map((file) => {
                      const badge = getDriveMimeBadge(file.mimeType);
                      const isPinned = pinnedFile?.id === file.id;
                      return (
                        <div
                          key={file.id}
                          className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                            isPinned
                              ? 'border-[#818CF8]/55 bg-[#818CF8]/[0.08]'
                              : 'border-white/10 bg-[#0B1222]/85 hover:border-[#38BDF8]/40'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#BAE6FD]">
                                {badge.label}
                              </span>
                              <span className="font-mono text-[10px] text-slate-400">
                                {formatDriveFileSize(file.size)}
                              </span>
                            </div>
                            <p
                              className="mt-2.5 line-clamp-2 text-sm font-semibold text-white"
                              title={file.name}
                            >
                              {file.name}
                            </p>
                            <p className="mt-1 font-mono text-[11px] text-slate-400">
                              Updated {formatDriveModifiedDate(file.modifiedTime)}
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                            <button
                              type="button"
                              onClick={() =>
                                setPinnedFile(isPinned ? null : file)
                              }
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-[#818CF8] cursor-pointer"
                            >
                              <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{isPinned ? 'Pinned' : 'Pin for HR'}</span>
                            </button>

                            {file.webViewLink && (
                              <a
                                href={file.webViewLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#38BDF8] hover:underline"
                              >
                                <span>Open</span>
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </TiltCard3D>
        </Reveal3D>
      </div>

      {/* Explicit Confirmation Modal before creating a file in Google Drive */}
      {confirmSaveOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drive-save-confirm-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070E]/85 p-4 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget && !savingToDrive) {
              setConfirmSaveOpen(false);
            }
          }}
        >
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0C1322] p-6 shadow-[0_32px_90px_rgba(2,6,23,0.9)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs font-semibold text-[#38BDF8]">
                  Confirm Google Drive Upload
                </p>
                <h3
                  id="drive-save-confirm-title"
                  className="mt-1 text-lg font-bold text-white"
                >
                  Save Portfolio Brief to My Drive?
                </h3>
              </div>
              <button
                type="button"
                disabled={savingToDrive}
                onClick={() => setConfirmSaveOpen(false)}
                aria-label="Cancel upload"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-300">
              This will create a new Markdown file containing your complete
              portfolio summary (projects, internships, skills, and contact
              details) in the root folder of your Google Drive.
            </p>

            <div className="mt-4">
              <label
                htmlFor="drive-export-filename"
                className="block text-xs font-medium text-slate-300"
              >
                File Name
              </label>
              <input
                id="drive-export-filename"
                type="text"
                value={exportFileName}
                onChange={(e) => setExportFileName(e.target.value)}
                disabled={savingToDrive}
                className="mt-1.5 h-10 w-full rounded-xl border border-white/15 bg-[#090F1D] px-3 font-mono text-xs text-white focus:border-[#38BDF8]/65 focus:outline-none"
              />
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={savingToDrive}
                onClick={() => setConfirmSaveOpen(false)}
                className="inline-flex h-10 items-center rounded-xl border border-white/15 bg-white/[0.04] px-4 text-xs font-semibold text-slate-200 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={savingToDrive}
                onClick={() => void handleConfirmSaveToDrive()}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-4 text-xs font-semibold text-[#090D16] hover:brightness-110 disabled:opacity-60 cursor-pointer"
              >
                {savingToDrive ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <CloudUpload className="h-3.5 w-3.5" />
                    <span>Confirm &amp; Save to Drive</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
