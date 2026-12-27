import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { acceptsExerciseAnswer, type Exercise } from '@smartlingo/domain';
import { Button } from './controls';
import { colors, styles as s } from './theme';

type Props = {
  items: Exercise[];
  start: number;
  disabled: boolean;
  onAttempt: (index: number, correct: boolean, helped: boolean, after: () => void) => void;
  onFinish: () => void;
};

export function PracticeSet({ items, start, disabled, onAttempt, onFinish }: Props) {
  const [index, setIndex] = useState(start);
  const [misses, setMisses] = useState<number[]>([]);
  const item = items[index];
  const review = item.kind === 'review';
  const position = items.slice(0, index + 1).filter(question => question.kind === item.kind).length;
  const total = items.filter(question => question.kind === item.kind).length;
  const last = index === items.length - 1;
  return <View style={s.card}>
    <Text style={s.eyebrow}>{review ? 'Review quiz' : item.kind === 'translation' ? 'Translation' : 'Fill in the blank'} · {position} of {total}</Text>
    <Question key={index} item={item} disabled={disabled}
      submit={(correct, helped, after) => onAttempt(index, correct, helped, () => {
        if (!correct && review) setMisses(current => [...new Set([...current, index])]);
        after();
      })}
      nextLabel={last ? 'See results →' : !review && items[index + 1].kind === 'review' ? 'Start review quiz →' : 'Next question →'}
      onNext={() => last ? onFinish() : setIndex(index + 1)} />
    {last && review && misses.length > 0 && <Text style={s.muted}>Worth another look · {misses.map(i => items[i].prompt).join(' · ')}</Text>}
  </View>;
}

function Question({ item, disabled, submit, onNext, nextLabel }: {
  item: Exercise; disabled: boolean;
  submit: (correct: boolean, helped: boolean, after: () => void) => void;
  onNext: () => void; nextLabel: string;
}) {
  const [input, setInput] = useState('');
  const [helped, setHelped] = useState(false);
  const [result, setResult] = useState<'correct' | 'incorrect'>();
  const [tried, setTried] = useState<string[]>([]);
  const cloze = item.kind === 'cloze';
  function check(value: string) {
    if (disabled || result === 'correct' || !value.trim()) return;
    const correct = acceptsExerciseAnswer(item, value);
    submit(correct, helped || tried.length > 0, () => {
      setResult(correct ? 'correct' : 'incorrect');
      if (!correct) setTried(current => [...current, value]);
    });
  }
  return <View style={{ gap: 14 }}>
    <Text accessibilityRole="header" style={s.heading}>{item.prompt}</Text>
    <Text style={s.body}>{item.context}</Text>
    {result === 'correct' ? <>
      <View style={[s.notice, { backgroundColor: colors.green }]}>
        <Text accessibilityLiveRegion="polite" style={s.heading}>✓ {item.answer}</Text>
        <Text style={s.body}>{item.explanation}</Text>
      </View>
      <Button primary onPress={onNext}>{nextLabel}</Button>
    </> : <>
      {cloze && <>
        <TextInput accessibilityLabel="Missing word or phrase" placeholder={item.kana ? 'Enter kanji or kana' : 'Type the missing words'} style={s.input}
          value={input} editable={!disabled} autoCapitalize="none" autoCorrect={false} onChangeText={setInput}
          onSubmitEditing={() => check(input)} />
        <View style={s.row}>
          <Button primary onPress={() => check(input)} disabled={disabled || !input.trim()}>Check answer</Button>
          {!helped && <Button onPress={() => setHelped(true)}>Show word bank</Button>}
        </View>
      </>}
      {(!cloze || helped) && item.choices.map(option =>
        <Button key={option} disabled={disabled || tried.includes(option)} onPress={() => check(option)}>{option}</Button>)}
      {result === 'incorrect' && <Text accessibilityLiveRegion="polite" style={s.body}>{cloze
        ? 'Check the spelling and the words around the gap. The word bank can help.'
        : 'Try again. Look at the meaning of the whole expression.'}</Text>}
    </>}
  </View>;
}
