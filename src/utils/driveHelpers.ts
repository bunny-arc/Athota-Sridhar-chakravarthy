export type DriveFileCategory = 'all' | 'pdf' | 'docs' | 'images';

export interface DriveFileItem {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string;
  size?: string;
  webViewLink?: string;
}

export function escapeDriveQueryLiteral(raw: string): string {
  return raw.replace(/\\/g, '\\\\').replace(/'/g, "\\'").trim();
}

export function buildDriveSearchQuery(
  searchTerm: string,
  category: DriveFileCategory
): string {
  const clauses: string[] = ['trashed = false'];

  if (category === 'pdf') {
    clauses.push("mimeType = 'application/pdf'");
  } else if (category === 'docs') {
    clauses.push(
      "(mimeType = 'application/vnd.google-apps.document' or mimeType = 'application/vnd.google-apps.spreadsheet' or mimeType = 'text/plain' or mimeType = 'text/markdown')"
    );
  } else if (category === 'images') {
    clauses.push("mimeType contains 'image/'");
  }

  const cleaned = escapeDriveQueryLiteral(searchTerm);
  if (cleaned.length > 0) {
    clauses.push(`name contains '${cleaned}'`);
  }

  return clauses.join(' and ');
}

export function getDriveMimeBadge(mimeType: string): {
  label: string;
  accent: 'cyan' | 'indigo' | 'emerald' | 'slate';
} {
  if (mimeType === 'application/pdf') {
    return { label: 'PDF', accent: 'cyan' };
  }
  if (mimeType === 'application/vnd.google-apps.document') {
    return { label: 'Google Doc', accent: 'indigo' };
  }
  if (mimeType === 'application/vnd.google-apps.spreadsheet') {
    return { label: 'Sheet', accent: 'emerald' };
  }
  if (mimeType === 'application/vnd.google-apps.presentation') {
    return { label: 'Slides', accent: 'indigo' };
  }
  if (mimeType === 'application/vnd.google-apps.folder') {
    return { label: 'Folder', accent: 'slate' };
  }
  if (mimeType.startsWith('image/')) {
    return { label: 'Image', accent: 'cyan' };
  }
  if (mimeType === 'text/markdown' || mimeType === 'text/plain') {
    return { label: 'Text', accent: 'emerald' };
  }
  return { label: 'File', accent: 'slate' };
}

export function formatDriveFileSize(bytes?: string): string {
  if (!bytes) return 'Cloud Doc';
  const parsed = Number(bytes);
  if (!Number.isFinite(parsed) || parsed < 0) return 'Cloud Doc';
  if (parsed < 1024) return `${parsed} B`;
  if (parsed < 1024 * 1024) return `${(parsed / 1024).toFixed(1)} KB`;
  return `${(parsed / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatDriveModifiedDate(iso?: string): string {
  if (!iso) return 'Recently updated';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Recently updated';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function buildDriveMultipartUpload(params: {
  fileName: string;
  mimeType: string;
  content: string;
  boundary?: string;
}): { body: string; contentType: string } {
  const boundary = params.boundary ?? 'asc_portfolio_drive_boundary_2026';
  const metadata = JSON.stringify({
    name: params.fileName.trim() || 'Athota_Sridhara_Portfolio_Summary.md',
    mimeType: params.mimeType,
  });

  const body = [
    `--${boundary}`,
    'Content-Type: application/json; charset=UTF-8',
    '',
    metadata,
    `--${boundary}`,
    `Content-Type: ${params.mimeType}; charset=UTF-8`,
    '',
    params.content,
    `--${boundary}--`,
  ].join('\r\n');

  return {
    body,
    contentType: `multipart/related; boundary=${boundary}`,
  };
}

export function buildRecruiterOneLinkPacket(params: {
  portfolioUrl: string;
  pinnedDriveFile?: DriveFileItem | null;
  candidateName: string;
}): string {
  const lines = [
    `${params.candidateName} — Portfolio & Resume Links`,
    `Interactive 3D Portfolio: ${params.portfolioUrl}`,
  ];
  if (params.pinnedDriveFile?.webViewLink) {
    lines.push(
      `Google Drive Document (${params.pinnedDriveFile.name}): ${params.pinnedDriveFile.webViewLink}`
    );
  }
  return lines.join('\n');
}
