// Spoken readings are authored (including particles), never guessed from kanji.
// Keep う and い in long vowels so beginners can recover the kana spelling.
const singles = new Map<string, string>();
for (const [kana, latin] of [
  ['あいうえお','a i u e o'], ['かきくけこ','ka ki ku ke ko'], ['がぎぐげご','ga gi gu ge go'],
  ['さしすせそ','sa shi su se so'], ['ざじずぜぞ','za ji zu ze zo'], ['たちつてと','ta chi tsu te to'],
  ['だぢづでど','da ji zu de do'], ['なにぬねの','na ni nu ne no'], ['はひふへほ','ha hi fu he ho'],
  ['ばびぶべぼ','ba bi bu be bo'], ['ぱぴぷぺぽ','pa pi pu pe po'], ['まみむめも','ma mi mu me mo'],
  ['やゆよ','ya yu yo'], ['らりるれろ','ra ri ru re ro'], ['わをんゔ','wa o n vu'],
  ['ぁぃぅぇぉ','a i u e o'],
]) {
  const values = latin.split(' ');
  [...kana].forEach((char, index) => singles.set(char, values[index]));
}
const pairs = new Map(Object.entries({
  ふぁ:'fa', ふぃ:'fi', ふぇ:'fe', ふぉ:'fo', てぃ:'ti', でぃ:'di', とぅ:'tu', どぅ:'du',
  うぃ:'wi', うぇ:'we', うぉ:'wo', しぇ:'she', じぇ:'je', ちぇ:'che', でゅ:'dyu', てゅ:'tyu',
  つぁ:'tsa', つぃ:'tsi', つぇ:'tse', つぉ:'tso', ゔぁ:'va', ゔぃ:'vi', ゔぇ:'ve', ゔぉ:'vo',
}));
for (const [kana, base] of Object.entries({
  き:'ky', ぎ:'gy', し:'sh', じ:'j', ち:'ch', に:'ny', ひ:'hy', び:'by', ぴ:'py', み:'my', り:'ry',
})) {
  for (const [small, vowel] of Object.entries({ ゃ:'a', ゅ:'u', ょ:'o' })) pairs.set(kana + small, base + vowel);
}

export function romaji(reading: string): string {
  const kana = reading.normalize('NFC').replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96));
  let output = '';
  let doubled = false;
  for (let i = 0; i < kana.length; i++) {
    const char = kana[i];
    if (char === 'っ') { doubled = true; continue; }
    if (char === 'ー') { output += output.match(/[aiueo]$/)?.[0] ?? ''; continue; }
    const pair = pairs.get(kana.slice(i, i + 2));
    const syllable = pair ?? singles.get(char) ?? char;
    if (pair) i++;
    if (char === 'ん' && /[あいうえおやゆよ]/.test(kana[i + 1])) output += "n'";
    else {
      if (doubled) output += syllable.startsWith('ch') ? 't' : syllable[0];
      output += syllable;
    }
    doubled = false;
  }
  return output;
}
