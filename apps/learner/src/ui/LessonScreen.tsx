import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Text, View, useWindowDimensions } from 'react-native';
import { checkAnswer, lessonProgress, type LearningEvent, type Lesson } from '@smartlingo/domain';
import { Badge, Button, Speak } from './controls';
import { levelLabel } from './topicDesign';
import { Icon } from './Icon';
import { Illustration } from './Illustration';
import { VocabularyCard } from './VocabularyCard';
import { colors, styles as s } from './theme';
import type { LearningModel } from './useLearning';

type Stage = 'vocabulary' | 'dialogue' | 'picture' | 'sentence' | 'finish';
const stages: { id: Stage; label: string }[] = [
  { id: 'vocabulary', label: 'Words' }, { id: 'dialogue', label: 'Dialogue' },
  { id: 'picture', label: 'Match' }, { id: 'sentence', label: 'Sentence' }, { id: 'finish', label: 'Finish' },
];

function resumeStage(lesson: Lesson, model: LearningModel): Stage {
  const progress = lessonProgress(lesson, model.events);
  if (progress.completed) return 'finish';
  if (lesson.vocabulary.some(entry => !progress.viewedIds.has(entry.id))) return 'vocabulary';
  if (!progress.pictureDone) return 'dialogue';
  return progress.sentenceDone ? 'finish' : 'sentence';
}

export function LessonScreen({ lesson, model, onExit, onStageChange, next, onOpen }: {
  lesson: Lesson; model: LearningModel; onExit: () => void; onStageChange?: () => void; next?: Lesson; onOpen?: (lesson: Lesson) => void;
}) {
  const compact = useWindowDimensions().width < 600;
  const progress = lessonProgress(lesson, model.events);
  const [stage, setStage] = useState<Stage>(() => resumeStage(lesson, model));
  const previousStage = useRef(stage);
  useEffect(() => {
    if (previousStage.current !== stage) {
      previousStage.current = stage;
      onStageChange?.();
    }
  }, [stage, onStageChange]);
  const readyToFinish = lesson.vocabulary.every(entry => progress.viewedIds.has(entry.id)) && progress.pictureDone && progress.sentenceDone;
  const viewedCount = lesson.vocabulary.filter(entry => progress.viewedIds.has(entry.id)).length;
  const count = viewedCount + Number(progress.pictureDone) + Number(progress.sentenceDone);
  const stageIndex = stages.findIndex(item => item.id === stage);

  function record(activity: LearningEvent['activity'], itemId: string, result: LearningEvent['result'], hints = 0, after?: () => void) {
    model.record({ id: crypto.randomUUID(), lessonId: lesson.id, revision: lesson.revision, itemId, activity, result, hints, occurredAt: new Date().toISOString() }, after);
  }
  function reviewVocabulary() {
    if (lesson.vocabulary.every(entry => progress.viewedIds.has(entry.id))) setStage('dialogue');
    else record('vocabulary', lesson.id, 'viewed', 0, () => setStage('dialogue'));
  }

  return <View style={{ gap: compact ? 16 : 22, minWidth: 0 }}>
    <View style={[s.row, { justifyContent: 'space-between', gap: 10 }]}>
      <Button quiet icon="arrowLeft" onPress={onExit}>Back to topic</Button>
      <View style={[s.row, { gap: 8 }]}><Badge>{levelLabel(lesson.level)}</Badge><Badge>{lesson.status === 'draft' ? 'Draft' : 'Published'}</Badge></View>
    </View>
    <View style={{ gap: 10 }}>
      {stage === 'vocabulary' && <Text style={s.eyebrow}>{lesson.topic}</Text>}
      <Text accessibilityRole="header" style={[s.title, compact && { fontSize: 28, lineHeight: 34 }]}>{lesson.subtitle}</Text>
      {stage === 'vocabulary' && <Text style={[s.body, { maxWidth: 720 }]}>{lesson.outcome}</Text>}
      {(stage === 'vocabulary' || stage === 'dialogue') && <View style={[s.row, { gap: 16 }]}>
        <View style={[s.row, { gap: 6 }]}><Icon name="clock" size={15} color={colors.muted} /><Text style={s.muted}>{lesson.durationMinutes} min</Text></View>
        <View style={[s.row, { gap: 6 }]}><Icon name="chat" size={15} color={colors.muted} /><Text style={s.muted}>Your role: {lesson.role}</Text></View>
      </View>}
    </View>
    <View style={{ gap: 10 }} accessibilityLabel={`${count} of ${lesson.vocabulary.length + 2} activities saved`}>
      <View style={{ flexDirection: 'row', gap: compact ? 4 : 12 }}>
        {stages.map((item, index) => {
          const current = item.id === stage;
          const passed = index < stageIndex || progress.completed;
          return <View key={item.id} accessibilityLabel={`${item.label}${current ? ', current step' : passed ? ', visited' : ''}`} style={{ flex: 1, minWidth: 0, gap: 7 }}>
            <View style={{ height: 3, borderRadius: 2, backgroundColor: current ? colors.forest : passed ? colors.green : colors.line }} />
            <View style={{ flexDirection: compact ? 'column' : 'row', alignItems: 'center', gap: compact ? 2 : 5 }}>
              {passed ? <Icon name="check" size={13} color={colors.forest} /> : <Text style={{ color: current ? colors.forest : colors.muted, fontSize: 11, fontWeight: '700' }}>{index + 1}</Text>}
              <Text style={{ fontSize: compact ? 11 : 13, lineHeight: 17, color: current ? colors.forest : colors.muted, fontWeight: current ? '700' : '500', flexShrink: 1 }}>{item.label}</Text>
            </View>
          </View>;
        })}
      </View>
      <View style={[s.row, { justifyContent: 'space-between', gap: 6 }]}>
        <Text style={[s.eyebrow, { fontSize: 11 }]}>{stage === 'vocabulary' ? `${lesson.vocabulary.length} words together` : stage === 'finish' ? 'Your session' : stages[stageIndex].label}</Text>
        <Text style={[s.muted, { fontSize: 12 }]}>{count}/{lesson.vocabulary.length + 2} activities saved</Text>
      </View>
    </View>

    {stage === 'vocabulary' && <View style={{ gap: 18 }}>
      <View style={[s.split, { gap: 16 }]}>{lesson.vocabulary.map(entry => <View key={entry.id} style={{ flexGrow: 1, flexShrink: 1, flexBasis: 300, minWidth: 0 }}>
        <VocabularyCard entry={entry} model={model} />
      </View>)}</View>
      <View style={[s.card, s.row, { padding: 18, justifyContent: 'space-between', gap: 14 }]}>
        <Text style={[s.muted, { flexShrink: 1 }]}>Continue when you have reviewed these words.</Text>
        <Button primary disabled={model.blocked} onPress={reviewVocabulary}>Continue to dialogue →</Button>
      </View>
    </View>}

    {stage === 'dialogue' && <View style={[s.card, { width: '100%', maxWidth: 840, alignSelf: 'center', padding: compact ? 16 : 28, gap: 22 }]}>
      <ActivityHeading icon="chat" eyebrow="Words in context" title="A small conversation" description="Read both roles. Try saying your lines aloud." />
      <View style={{ gap: 12 }}>{lesson.dialogue.map((line, index) => <DialogueLine key={index} line={line} highlighted={line.role === lesson.role} />)}</View>
      <View style={[s.notice, { backgroundColor: colors.paper, padding: 18, gap: 8 }]}>
        <Text style={s.eyebrow}>Grammar</Text><Text style={[s.heading, { fontSize: 19, lineHeight: 26 }]}>{lesson.grammar.title}</Text><Text style={s.body}>{lesson.grammar.explanation}</Text>
      </View>
      <View style={[s.row, { justifyContent: 'flex-end' }]}><Button primary onPress={() => setStage('picture')}>{lesson.pictureActivity.mode === 'meaning' ? 'Try meaning practice →' : 'Try picture practice →'}</Button></View>
    </View>}
    {stage === 'picture' && <PictureActivity lesson={lesson} disabled={model.blocked} done={progress.pictureDone} record={record} onNext={() => setStage('sentence')} />}
    {stage === 'sentence' && <SentenceActivity lesson={lesson} disabled={model.blocked} done={progress.sentenceDone} record={record} onNext={() => setStage('finish')} />}

    {stage === 'finish' && <View style={[s.card, { width: '100%', maxWidth: 840, alignSelf: 'center', padding: compact ? 20 : 32, gap: 24 }]}>
      <View style={{ width: 58, height: 58, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.mint }}><Icon name={progress.completed ? 'check' : 'trophy'} size={28} color={colors.forest} /></View>
      <View style={{ gap: 10 }}>
        <Text style={[s.eyebrow, { color: colors.forest }]}>{progress.completed ? 'Session saved' : 'One final step'}</Text>
        <Text accessibilityRole="header" style={[s.title, { fontSize: compact ? 27 : 34, lineHeight: compact ? 34 : 41 }]}>{progress.completed ? 'Lesson complete' : 'Ready to finish?'}</Text>
        <Text style={s.body}>{lesson.outcome}</Text>
      </View>
      <View style={[s.row, { alignItems: 'stretch', gap: 12 }]}>
        <SessionStat value={`${viewedCount}/${lesson.vocabulary.length}`} label="Words explored" />
        <SessionStat value={`${Number(progress.pictureDone) + Number(progress.sentenceDone)}/2`} label="Activities solved" />
      </View>
      <Text style={s.muted}>Completing this session records your practice. Confidence grows with revisiting and using French in real life.</Text>
      {!progress.completed && <Button primary disabled={model.blocked || !readyToFinish} onPress={() => record('completion', lesson.id, 'completed')}>Finish and save session</Button>}
      {!readyToFinish && <Text style={s.muted}>Study every word and solve both activities before finishing.</Text>}
      {progress.completed && next && onOpen && <Button primary trailingIcon="arrowRight" onPress={() => onOpen(next)}>Next lesson · {next.subtitle}</Button>}
      <View style={[s.row, { borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 18, justifyContent: 'space-between' }]}>
        <Button icon="book" onPress={() => setStage('vocabulary')}>Revisit the words</Button><Button primary={progress.completed && !next} onPress={onExit}>Back to topic →</Button>
      </View>
    </View>}
  </View>;
}

type ActivityProps = { lesson: Lesson; disabled: boolean; done: boolean; record: (activity: LearningEvent['activity'], itemId: string, result: LearningEvent['result'], hints?: number, after?: () => void) => void; onNext: () => void };

function ActivityHeading({ icon, eyebrow, title, description }: { icon: 'chat' | 'target' | 'layers'; eyebrow: string; title: string; description?: string }) {
  return <View style={{ gap: 8 }}>
    <View style={[s.row, { gap: 8 }]}><Icon name={icon} size={17} color={colors.forest} /><Text style={[s.eyebrow, { color: colors.forest }]}>{eyebrow}</Text></View>
    <Text accessibilityRole="header" style={s.heading}>{title}</Text>
    {!!description && <Text style={s.muted}>{description}</Text>}
  </View>;
}

function SessionStat({ value, label }: { value: string; label: string }) {
  return <View style={{ backgroundColor: colors.paper, padding: 16, borderRadius: 12, flexGrow: 1, flexBasis: 140, minWidth: 0, gap: 5 }}>
    <Text style={[s.heading, { color: colors.forest }]}>{value}</Text><Text style={s.muted}>{label}</Text>
  </View>;
}

function Feedback({ done, children }: { done: boolean; children: ReactNode }) {
  return <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 9, backgroundColor: done ? colors.mint : colors.paper, padding: 14, borderRadius: 12 }}>
    {done && <View style={{ paddingTop: 3 }}><Icon name="check" size={18} color={colors.forest} /></View>}
    <Text accessibilityLiveRegion="polite" style={[s.body, { flex: 1, minWidth: 0, fontSize: 15, lineHeight: 23, color: done ? colors.forest : colors.ink }]}>{children}</Text>
  </View>;
}

function Hint({ children }: { children: ReactNode }) {
  return <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10, padding: 14, borderLeftWidth: 2, borderLeftColor: colors.forest, backgroundColor: colors.paper, borderRadius: 4 }}>
    <View style={{ paddingTop: 3 }}><Icon name="lightbulb" size={18} color={colors.forest} /></View><Text style={[s.body, { flex: 1, minWidth: 0 }]}>{children}</Text>
  </View>;
}

function DialogueLine({ line, highlighted }: { line: Lesson['dialogue'][number]; highlighted: boolean }) {
  const [voiceError, setVoiceError] = useState('');
  return <View style={{ backgroundColor: highlighted ? colors.mint : colors.paper, borderRadius: 12, padding: 16, gap: 6, marginLeft: highlighted ? 12 : 0, marginRight: highlighted ? 0 : 12 }}>
    <Text style={[s.eyebrow, { color: highlighted ? colors.forest : colors.muted, fontSize: 10 }]}>{line.role}</Text>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <Text style={[s.heading, { flex: 1, minWidth: 0, fontSize: 19, lineHeight: 28 }]}>{line.target}</Text><Speak text={line.target} onError={setVoiceError} />
    </View><Text style={[s.muted, { color: highlighted ? colors.forest : colors.muted }]}>{line.meaning}</Text>
    {!!voiceError && <Text accessibilityRole="alert" style={[s.muted, { color: colors.danger }]}>{voiceError}</Text>}
  </View>;
}

function PictureActivity({ lesson, disabled, done, record, onNext }: ActivityProps) {
  const compact = useWindowDimensions().width < 600;
  const [feedback, setFeedback] = useState('');
  const [choice, setChoice] = useState('');
  const [hint, setHint] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const target = lesson.vocabulary.find(entry => entry.id === lesson.pictureActivity.entryId)!;
  const meaningMode = lesson.pictureActivity.mode === 'meaning';
  function choose(id: string) {
    const correct = id === target.id;
    record('picture', target.id, correct ? 'correct' : 'incorrect', Number(hintUsed), () => {
      setChoice(id);
      setFeedback(correct
        ? meaningMode ? 'That’s it. You matched the meaning.' : 'That’s it. You matched the picture.'
        : meaningMode ? 'Try again. Match the meaning with the French phrase.' : 'Take another look. Compare the object in the picture with the words. You can try again.');
    });
  }
  return <View style={[s.card, { width: '100%', maxWidth: 840, alignSelf: 'center', padding: compact ? 16 : 28, gap: 22 }]}>
    <ActivityHeading icon="target" eyebrow={meaningMode ? 'Meaning practice' : 'Picture practice'} title={lesson.pictureActivity.prompt} />
    <View style={[s.notice, { minHeight: meaningMode ? 125 : 220, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.paper }]}>
      {meaningMode ? <Text accessibilityRole="header" style={[s.heading, { textAlign: 'center', fontSize: compact ? 23 : 28, lineHeight: 36 }]}>{target.meaning}</Text>
        : <Illustration picture={target.picture} alt={target.pictureAlt} size={260} />}
    </View>
    <View style={[s.row, { alignItems: 'stretch', gap: 10 }]}>{lesson.pictureActivity.choices.map(id => <View key={id} style={{ flexGrow: 1, flexBasis: 200, minWidth: 0 }}>
      <Button selected={done ? id === target.id : id === choice} disabled={disabled || done} onPress={() => choose(id)}>{lesson.vocabulary.find(entry => entry.id === id)!.target}</Button>
    </View>)}</View>
    <Feedback done={done}>{feedback || (done ? `${meaningMode ? 'Meaning' : 'Picture'} matched. Your result is saved.` : 'Choose a phrase. There’s no timer.')}</Feedback>
    <View style={[s.row, { justifyContent: 'space-between' }]}>
      <Button icon="lightbulb" onPress={() => { setHint(!hint); setHintUsed(true); }}>{hint ? 'Hide hint' : 'Show a hint'}</Button>
      {done && <Button primary onPress={onNext}>Build a sentence →</Button>}
    </View>
    {hint && <Hint>{meaningMode ? target.example : target.meaning}</Hint>}
  </View>;
}

function SentenceActivity({ lesson, disabled, done, record, onNext }: ActivityProps) {
  const compact = useWindowDimensions().width < 600;
  const [selected, setSelected] = useState<number[]>([]);
  const [hint, setHint] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [feedback, setFeedback] = useState('');
  const exercise = lesson.sentenceActivity;
  const answer = selected.map(index => exercise.tokens[index]).join(' ');
  function check() {
    const result = checkAnswer(answer, exercise);
    record('sentence', exercise.id, result, Number(hintUsed), () => setFeedback(result === 'correct' ? 'That works. Your sentence is saved.' : result === 'almost' ? 'Very close. Check the accents, then try again.' : 'Try a different order. Tap a chosen piece to return it, or use the hint.'));
  }
  return <View style={[s.card, { width: '100%', maxWidth: 840, alignSelf: 'center', padding: compact ? 16 : 28, gap: 22 }]}>
    <ActivityHeading icon="layers" eyebrow="Sentence building" title={exercise.prompt} />
    <View style={{ minHeight: 140, padding: 18, borderRadius: 12, gap: 14, backgroundColor: done ? colors.mint : colors.paper, borderWidth: 1, borderColor: done ? '#C6DDD1' : colors.line }}>
      <Text style={[s.eyebrow, { fontSize: 10, color: done ? colors.forest : colors.muted }]}>{done && !selected.length ? 'Example answer' : 'Your sentence'}</Text>
      <View style={s.row}>
        {selected.length ? selected.map((index, position) => <Button key={index} disabled={disabled || done} label={`Remove ${exercise.tokens[index]}`} onPress={() => { setSelected(selected.filter((_, at) => at !== position)); setFeedback(''); }}>{exercise.tokens[index]} ×</Button>)
          : <Text style={done ? s.body : s.muted}>{done ? exercise.answers[0] : 'Tap the pieces below to put them in order.'}</Text>}
      </View>
    </View>
    <View style={s.row}>{exercise.tokens.map((token, index) => <Button key={index} disabled={selected.includes(index) || disabled || done} onPress={() => { setSelected([...selected, index]); setFeedback(''); }}>{token}</Button>)}</View>
    <View style={s.row}>
      <Button primary disabled={disabled || done || selected.length !== exercise.tokens.length} onPress={check}>Check sentence</Button>
      <Button disabled={disabled || done || !selected.length} onPress={() => { setSelected([]); setFeedback(''); }}>Clear</Button>
      <Button icon="lightbulb" onPress={() => { setHint(!hint); setHintUsed(true); }}>{hint ? 'Hide hint' : 'Show a hint'}</Button>
    </View>
    {hint && <Hint>{exercise.hint}</Hint>}
    <Feedback done={done}>{feedback || (done ? 'Sentence solved. Your result is saved.' : 'You can change your answer and try again.')}</Feedback>
    {done && <><Text style={s.body}>{exercise.explanation}</Text><View style={[s.row, { justifyContent: 'flex-end' }]}><Button primary onPress={onNext}>Continue →</Button></View></>}
  </View>;
}
