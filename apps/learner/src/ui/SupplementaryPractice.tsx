import { Text, View } from 'react-native';
import type { LessonPracticeResult, LessonPracticeSet, LessonPracticeTask, TargetLanguage } from '@smartlingo/domain';
import { audio } from '../audio';
import { useVisitState } from '../app/WebNavigation';
import { Disclosure } from './Disclosure';
import { styles as s } from './theme';
import { PracticeTasks } from './PracticeTasks';

export function SupplementaryPractice({ language, practice, completedIds, onResult, disabled, browseOnly, guided, quiz }: {
  language: TargetLanguage;
  practice: LessonPracticeSet;
  completedIds: readonly string[];
  onResult: (task: LessonPracticeTask, result: LessonPracticeResult, assisted: boolean) => void;
  disabled: boolean;
  browseOnly: boolean;
  guided: boolean;
  quiz?: boolean;
}) {
  const [open, setOpen] = useVisitState(`lesson-practice-open:${practice.tasks[0].id}`, false);
  const tasks = <PracticeTasks language={language} tasks={practice.tasks} completedIds={completedIds}
    disabled={disabled && !browseOnly} onResult={browseOnly ? undefined : onResult} />;
  if (!guided && practice.tasks.length === 1 && practice.tasks[0].mode === 'self' && !practice.tasks[0].response) return tasks;
  const finished = practice.tasks.every(task => completedIds.includes(task.id));
  const count = practice.tasks.filter(task => completedIds.includes(task.id)).length;
  return <Disclosure open={open} onOpenChange={expanded => { if (!expanded) audio.stop(); setOpen(expanded); }}
    title={quiz ? 'Practice and review quiz' : guided ? (practice.checkpoint ? 'Can-do practice and checkpoint' : 'Can-do practice') : practice.checkpoint ? 'Unit check' : 'Real-life practice'}
    description={finished ? 'Practice complete. Revisit any task.' : `${count} of ${practice.tasks.length} tasks recorded`}>
    <View style={{ gap: 12 }} accessibilityLiveRegion="polite">
      {browseOnly && <Text style={s.muted}>You can practise here while saving is unavailable.</Text>}
      {practice.revisit && <Text style={s.muted}>Review next · {practice.revisit}</Text>}
    </View>
    {tasks}
  </Disclosure>;
}
