/** Shown when a builder tries to submit or resubmit while the queue is closed. */
export const SUBMISSIONS_PAUSED = 'Submissions are paused for now.';

/**
 * Project submissions stay closed unless SUBMISSIONS_OPEN is exactly "true".
 * Unset, empty, "false", and anything else keep the queue shut, so a deploy
 * of this change pauses submissions without a new env var.
 */
export function submissionsAreOpen(value: string | undefined): boolean {
	return value?.trim().toLowerCase() === 'true';
}
