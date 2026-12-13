import { CHORD_MATCHINGS, type ChordMatching } from '../../core/wait.ts';
import { readPref, writePref } from '../../lib/localPrefs.ts';

const CHORD_MATCHING_PREF = 'dacapo.pieces.chordMatching';
const DEFAULT_CHORD_MATCHING: ChordMatching = 'hold';

export function isChordMatching(value: string | null): value is ChordMatching {
  return CHORD_MATCHINGS.some((matching) => matching === value);
}

export function readChordMatching(): ChordMatching {
  const value = readPref(CHORD_MATCHING_PREF);
  return isChordMatching(value) ? value : DEFAULT_CHORD_MATCHING;
}

export function writeChordMatching(matching: ChordMatching): void {
  writePref(CHORD_MATCHING_PREF, matching === DEFAULT_CHORD_MATCHING ? null : matching);
}
