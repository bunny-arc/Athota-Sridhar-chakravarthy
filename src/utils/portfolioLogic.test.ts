import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, SKILL_GROUPS } from '../data/portfolioData';
import {
  buildMailtoHref,
  buildPlainTextProfileSummary,
  filterProjects,
  filterSkillGroups,
  validateContactForm,
} from './portfolioLogic';

test('filterProjects returns all 5 projects when category is all and techQuery is empty', () => {
  const result = filterProjects(PROJECTS, 'all', '');
  assert.equal(result.length, 5);
  assert.equal(result[0].id, 'the-bridge');
});

test('filterProjects filters accurately by category (fullstack, ml, blockchain)', () => {
  const fullstack = filterProjects(PROJECTS, 'fullstack');
  assert.equal(fullstack.length, 2);
  assert.ok(fullstack.every((p) => p.category === 'fullstack'));

  const ml = filterProjects(PROJECTS, 'ml');
  assert.equal(ml.length, 2);
  assert.ok(ml.some((p) => p.id === 'har-fall-detection'));
  assert.ok(ml.some((p) => p.id === 'brain-tumor-detection'));

  const blockchain = filterProjects(PROJECTS, 'blockchain');
  assert.equal(blockchain.length, 1);
  assert.equal(blockchain[0].id, 'authprivacychain');
});

test('filterProjects matches tech pill & 3D skill globe clicks accurately', () => {
  const geminiMatches = filterProjects(PROJECTS, 'all', 'Gemini AI');
  assert.equal(geminiMatches.length, 1);
  assert.equal(geminiMatches[0].id, 'the-bridge');

  const flaskMatches = filterProjects(PROJECTS, 'all', 'Flask');
  assert.equal(flaskMatches.length, 1);
  assert.equal(flaskMatches[0].id, 'brain-tumor-detection');

  const pythonMatches = filterProjects(PROJECTS, 'all', 'Python');
  assert.ok(pythonMatches.length >= 3);
});

test('filterSkillGroups filters 6 skill domains by skill keyword or title', () => {
  assert.equal(filterSkillGroups(SKILL_GROUPS, '').length, 6);

  const geminiResult = filterSkillGroups(SKILL_GROUPS, 'Gemini');
  assert.equal(geminiResult.length, 1);
  assert.equal(geminiResult[0].id, 'aiml');

  const emptyResult = filterSkillGroups(SKILL_GROUPS, 'NonExistentTechXYZ');
  assert.equal(emptyResult.length, 0);
});

test('validateContactForm rejects empty/invalid inputs and accepts valid inquiries', () => {
  const emptyErrors = validateContactForm({
    name: ' ',
    email: 'invalid-email',
    inquiryType: 'SDE-1 Role',
    message: 'Hi',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.message);

  const validErrors = validateContactForm({
    name: 'Priya Sharma',
    email: 'priya@techcorp.com',
    inquiryType: 'SDE-1 / Full-Stack Role',
    message: 'We would love to schedule a technical interview for our Bengaluru team.',
  });
  assert.deepEqual(validErrors, {});
});

test('buildMailtoHref builds an encoded mailto URL targeting athotasridharchakravarthy@gmail.com', () => {
  const href = buildMailtoHref('athotasridharchakravarthy@gmail.com', {
    name: 'Priya Sharma',
    email: 'priya@techcorp.com',
    inquiryType: 'AI / ML Role',
    message: 'Interested in discussing your ML projects.',
  });
  assert.ok(href.startsWith('mailto:athotasridharchakravarthy@gmail.com?subject='));
  assert.ok(href.includes(encodeURIComponent('Priya Sharma')));
});

test('buildPlainTextProfileSummary contains updated contact links, flagship URL, and achievements', () => {
  const summary = buildPlainTextProfileSummary();
  assert.ok(summary.includes('Athota Sridhara Chakravarthy'));
  assert.ok(summary.includes('athotasridharchakravarthy@gmail.com'));
  assert.ok(summary.includes('https://github.com/bunny-arc'));
  assert.ok(summary.includes('https://bridge-to-btech.web.app/'));
  assert.ok(summary.includes('Internshala Student Partner'));
  assert.ok(summary.includes('Brain Tumor Detection System'));
});
