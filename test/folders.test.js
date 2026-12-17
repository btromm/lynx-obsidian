'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { folderNameError, newFolderPath } = require('./load');

test('folderNameError accepts ordinary names', () => {
  assert.equal(folderNameError('Projects'), null);
  assert.equal(folderNameError('2026 notes'), null);
});

test('folderNameError rejects empty names and path separators', () => {
  assert.match(folderNameError(''), /Enter a folder name/);
  for (const name of ['a/b', 'a\\b', 'a:b']) {
    assert.match(folderNameError(name), /can’t contain/);
  }
});

test('newFolderPath puts top-level folders at the vault root', () => {
  assert.equal(newFolderPath('/', 'Projects'), 'Projects');
  assert.equal(newFolderPath('', 'Projects'), 'Projects');
});

test('newFolderPath nests inside the parent folder', () => {
  assert.equal(newFolderPath('Work', 'Projects'), 'Work/Projects');
  assert.equal(newFolderPath('Work/2026', 'Projects'), 'Work/2026/Projects');
});
