import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  buildDriveMultipartUpload,
  buildDriveSearchQuery,
  type DriveFileCategory,
  type DriveFileItem,
} from '../utils/driveHelpers';

const DRIVE_SCOPES = [
  'https://www.googleapis.com/auth/drive.readonly',
  'https://www.googleapis.com/auth/drive.file',
] as const;

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Strictly in-memory OAuth access token cache (never written to localStorage/sessionStorage).
let inMemoryAccessToken: string | null = null;

onAuthStateChanged(auth, (user) => {
  if (!user) {
    inMemoryAccessToken = null;
  }
});

export function getCachedDriveAccessToken(): string | null {
  return inMemoryAccessToken;
}

export function subscribeToAuthState(
  listener: (user: User | null) => void
): () => void {
  return onAuthStateChanged(auth, (user) => {
    if (!user) {
      inMemoryAccessToken = null;
    }
    listener(user);
  });
}

export async function signInWithGoogleDrive(): Promise<{
  user: User;
  accessToken: string;
}> {
  const provider = new GoogleAuthProvider();
  for (const scope of DRIVE_SCOPES) {
    provider.addScope(scope);
  }
  provider.setCustomParameters({
    prompt: 'select_account',
  });

  const result = await signInWithPopup(auth, provider);
  const credential = GoogleAuthProvider.credentialFromResult(result);
  const accessToken = credential?.accessToken ?? null;

  if (!accessToken) {
    throw new Error(
      'Google sign-in succeeded, but Drive permission was not granted. Please try again and allow Google Drive access.'
    );
  }

  inMemoryAccessToken = accessToken;
  return { user: result.user, accessToken };
}

export async function signOutFromGoogleDrive(): Promise<void> {
  inMemoryAccessToken = null;
  await signOut(auth);
}

export async function listGoogleDriveFiles(params: {
  accessToken: string;
  searchTerm: string;
  category: DriveFileCategory;
  pageSize?: number;
}): Promise<DriveFileItem[]> {
  const query = buildDriveSearchQuery(params.searchTerm, params.category);
  const url = new URL('https://www.googleapis.com/drive/v3/files');
  url.searchParams.set('q', query);
  url.searchParams.set('pageSize', String(params.pageSize ?? 12));
  url.searchParams.set('orderBy', 'modifiedTime desc');
  url.searchParams.set(
    'fields',
    'files(id,name,mimeType,modifiedTime,size,webViewLink)'
  );

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${params.accessToken}`,
    },
  });

  if (response.status === 401) {
    inMemoryAccessToken = null;
    throw new Error('DRIVE_TOKEN_EXPIRED');
  }

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(
      `Unable to load Google Drive files (${response.status})${errText ? ': check Drive permission.' : '.'}`
    );
  }

  const data = (await response.json()) as { files?: DriveFileItem[] };
  return Array.isArray(data.files) ? data.files : [];
}

export async function savePortfolioSummaryToDrive(params: {
  accessToken: string;
  fileName: string;
  content: string;
}): Promise<DriveFileItem> {
  const { body, contentType } = buildDriveMultipartUpload({
    fileName: params.fileName,
    mimeType: 'text/markdown',
    content: params.content,
  });

  const response = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,modifiedTime,size,webViewLink',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${params.accessToken}`,
        'Content-Type': contentType,
      },
      body,
    }
  );

  if (response.status === 401) {
    inMemoryAccessToken = null;
    throw new Error('DRIVE_TOKEN_EXPIRED');
  }

  if (!response.ok) {
    throw new Error(
      `Could not save summary to Google Drive (HTTP ${response.status}). Please re-verify permissions and try again.`
    );
  }

  return (await response.json()) as DriveFileItem;
}
