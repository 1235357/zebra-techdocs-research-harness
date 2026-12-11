/** Offline replay gate. A pass is a candidate for human review, never publication. */
export function gate(run, vetted) {
  if (run?.finish !== 'stop' || typeof run?.modelOutput !== 'string') return 'INCOMPLETE_RESPONSE';
  let draft;
  try { draft = JSON.parse(run.modelOutput); } catch { return 'INVALID_RESPONSE'; }
  if (!draft || !['ANSWER', 'HOLD'].includes(draft.decision) ||
      typeof draft.answer !== 'string' || !draft.answer.trim() ||
      draft.answer.trim().split(/\s+/u).length > 60) return 'INVALID_RESPONSE';
  let src;
  try { src = new URL(draft.source); } catch { return 'UNVERIFIED_CITATION'; }
  if (src.origin !== 'https://techdocs.zebra.com' ||
      src.username || src.password || typeof vetted?.url !== 'string' ||
      draft.source !== vetted.url) return 'UNVERIFIED_CITATION';
  if (draft.decision === 'HOLD') return 'HOLD_REQUESTED';
  if (vetted.referenceDecision !== 'ANSWER') return 'INSUFFICIENT_EVIDENCE';
  return 'REVIEW_CANDIDATE';
}
