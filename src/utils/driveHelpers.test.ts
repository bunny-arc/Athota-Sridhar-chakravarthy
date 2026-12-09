import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildDriveMultipartUpload,
  buildDriveSearchQuery,
  buildRecruiterOneLinkPacket,
  escapeDriveQueryLiteral,
  formatDriveFileSize,
  getDriveMimeBadge,
} from './driveHelpers.ts';

test('escapeDriveQueryLiteral safely escapes backslashes and single quotes', () => {
  assert.equal(escapeDriveQueryLiteral("Athota's \\ Resume"), "Athota\\'s \\\\ Resume");
});

test('buildDriveSearchQuery composes category and search clauses cleanly', () => {
  assert.equal(buildDriveSearchQuery('', 'all'), 'trashed = false');
  assert.equal(
    buildDriveSearchQuery('Resume', 'pdf'),
    "trashed = false and mimeType = 'application/pdf' and name contains 'Resume'"
  );
  assert.equal(
    buildDriveSearchQuery("B.Tech'26", 'images'),
    "trashed = false and mimeType contains 'image/' and name contains 'B.Tech\\'26'"
  );
});

test('getDriveMimeBadge maps common Drive MIME types', () => {
  assert.equal(getDriveMimeBadge('application/pdf').label, 'PDF');
  assert.equal(
    getDriveMimeBadge('application/vnd.google-apps.document').label,
    'Google Doc'
  );
  assert.equal(getDriveMimeBadge('image/png').label, 'Image');
  assert.equal(getDriveMimeBadge('application/octet-stream').label, 'File');
});

test('formatDriveFileSize handles bytes, KB, MB, and cloud docs', () => {
  assert.equal(formatDriveFileSize(undefined), 'Cloud Doc');
  assert.equal(formatDriveFileSize('512'), '512 B');
  assert.equal(formatDriveFileSize('20480'), '20.0 KB');
  assert.equal(formatDriveFileSize('2621440'), '2.50 MB');
});

test('buildDriveMultipartUpload formats valid multipart/related body', () => {
  const res = buildDriveMultipartUpload({
    fileName: 'ASC_Portfolio.md',
    mimeType: 'text/markdown',
    content: '# Portfolio',
    boundary: 'test_boundary',
  });
  assert.equal(res.contentType, 'multipart/related; boundary=test_boundary');
  assert.ok(res.body.includes('"name":"ASC_Portfolio.md"'));
  assert.ok(res.body.includes('# Portfolio'));
  assert.ok(res.body.endsWith('--test_boundary--'));
});

test('buildRecruiterOneLinkPacket includes pinned Drive file when present', () => {
  const text = buildRecruiterOneLinkPacket({
    portfolioUrl: 'https://example.com',
    candidateName: 'Athota Sridhara Chakravarthy',
    pinnedDriveFile: {
      id: '123',
      name: 'Athota_Resume_2026.pdf',
      mimeType: 'application/pdf',
      webViewLink: 'https://drive.google.com/file/d/123/view',
    },
  });
  assert.ok(text.includes('https://example.com'));
  assert.ok(text.includes('Athota_Resume_2026.pdf'));
  assert.ok(text.includes('https://drive.google.com/file/d/123/view'));
});
