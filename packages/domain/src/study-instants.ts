function studyInstantParts(instant: string): { wholeSecond: number; fraction: string } {
  const match = /\.(\d+)(?=[Z+-])/u.exec(instant);
  if (!match) return { wholeSecond: Date.parse(instant), fraction: '' };
  // Some date parsers misread very long fractions. Parse only the whole second and offset.
  const withoutFraction = instant.slice(0, match.index) + instant.slice(match.index + match[0].length);
  return { wholeSecond: Date.parse(withoutFraction), fraction: match[1] };
}

function trimFraction(fraction: string): string {
  let end = fraction.length;
  while (end > 0 && fraction[end - 1] === '0') end--;
  return fraction.slice(0, end);
}

export function studyInstantMilliseconds(instant: string): number {
  const { wholeSecond, fraction } = studyInstantParts(instant);
  return wholeSecond + Number(fraction.slice(0, 3).padEnd(3, '0'));
}

/** Compare saved ISO timestamps by instant, preserving precision beyond milliseconds. */
export function compareStudyInstants(left: string, right: string): number {
  if (left === right) return 0;
  const leftInstant = studyInstantParts(left);
  const rightInstant = studyInstantParts(right);
  if (!Number.isFinite(leftInstant.wholeSecond)) return Number.isFinite(rightInstant.wholeSecond) ? -1 : 0;
  if (!Number.isFinite(rightInstant.wholeSecond)) return 1;
  if (leftInstant.wholeSecond !== rightInstant.wholeSecond) return leftInstant.wholeSecond - rightInstant.wholeSecond;

  const leftFraction = trimFraction(leftInstant.fraction);
  const rightFraction = trimFraction(rightInstant.fraction);
  if (leftFraction === rightFraction) return 0;
  return leftFraction < rightFraction ? -1 : 1;
}
