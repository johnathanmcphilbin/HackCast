import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { submissionsAreOpen } from './submissions-flag.ts';

describe('submissions flag', () => {
	it('stays closed unless SUBMISSIONS_OPEN is true', () => {
		assert.equal(submissionsAreOpen(undefined), false);
		assert.equal(submissionsAreOpen(''), false);
		assert.equal(submissionsAreOpen('false'), false);
		assert.equal(submissionsAreOpen('0'), false);
		assert.equal(submissionsAreOpen('yes'), false);
		assert.equal(submissionsAreOpen('TRUE '), true);
		assert.equal(submissionsAreOpen('true'), true);
	});
});
