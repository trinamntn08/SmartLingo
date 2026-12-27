import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { ActivityIndicator, Platform, ScrollView, Text, useWindowDimensions, View } from 'react-native';
import { courseNames, courseProgress, groupLessonTopics, lessonProgress, stageLabel, type Course, type Lesson } from '@smartlingo/domain';
import { audio } from './src/audio';
import { AudioPreferencesPanel } from './src/audio/AudioPreferencesPanel';
import { GeneratedSpeechPanel } from './src/audio/generated/GeneratedSpeechPanel';
import { Badge, Button } from './src/ui/controls';
import { CourseSwitch, ReadingPreferences, useCourse, WordHeading } from './src/ui/CourseControls';
import { WordIllustration } from './src/ui/WordIllustration';
import { LessonScreen } from './src/ui/LessonScreen';
import { Notebook } from './src/ui/Notebook';
import { TopicCatalogue } from './src/ui/TopicCatalogue';
import { TopicSidebar } from './src/ui/TopicSidebar';
import { BrandHome } from './src/ui/BrandHome';
import { colors, styles as s } from './src/ui/theme';
import { useLearning, type LearningModel } from './src/ui/useLearning';
import { CurriculumEditor } from './src/editor/CurriculumEditor';
import { useCatalogue } from './src/content/useCatalogue';
import { BackupPanel } from './src/backup/BackupPanel';
import { OfflinePanel } from './src/offline/OfflinePanel';
import { FrenchPractice } from './src/practice/FrenchPractice';

const tabs = ['Today', 'Explore', 'Practice', 'Review', 'Profile'] as const;
type Tab = typeof tabs[number];

export default function App() {
  const [editorOpen, setEditorOpen] = useState(() => typeof window !== 'undefined' && window.location.hash === '#editor');
  const [editorVisited, setEditorVisited] = useState(editorOpen);
  const [homeRequest, setHomeRequest] = useState(0);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const updateRoute = () => {
      const open = window.location.hash === '#editor';
      setEditorOpen(open);
      if (open) setEditorVisited(true);
    };
    window.addEventListener('hashchange', updateRoute);
    return () => window.removeEventListener('hashchange', updateRoute);
  }, []);
  function showEditor(open: boolean) {
    audio.stop();
    if (open) setEditorVisited(true);
    setEditorOpen(open);
    if (typeof window !== 'undefined') window.location.hash = open ? 'editor' : '';
  }
  function goHome() { showEditor(false); setHomeRequest(current => current + 1); }
  return <ReadingPreferences><View style={s.app}>
    <View style={{ flex: 1, display: editorOpen ? 'none' : 'flex' }}><LearnerApp active={!editorOpen} onOpenEditor={() => showEditor(true)} homeRequest={homeRequest} onHome={goHome} /></View>
    {editorVisited && <View style={{ flex: 1, display: editorOpen ? 'flex' : 'none' }}><CurriculumEditor onExit={() => showEditor(false)} onHome={goHome} /></View>}
  </View></ReadingPreferences>;
}

function LearnerApp({ active, onOpenEditor, homeRequest, onHome }: { active: boolean; onOpenEditor: () => void; homeRequest: number; onHome: () => void }) {
  const model = useLearning();
  const catalogue = useCatalogue();
  const [tab, setTab] = useState<Tab>('Today');
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const { width } = useWindowDimensions();
  const wide = width >= 1050;
  const compact = width < 500;
  const [course, setCourse] = useCourse();
  const lessons = catalogue.lessons.filter(item => item.language === course);
  const topics = groupLessonTopics(lessons);
  const suggestion = lesson ? courseProgress(lessons, model.events).next : undefined;
  const courseModel = { ...model, notebook: model.notebook.filter(entry =>
    entry.sourceEntryId.startsWith('ja.') === (course === 'ja-JP')) };
  function switchCourse(next: Course) {
    if (course === next) return;
    setCourse(next);
    navigate(lesson ? 'Explore' : tab);
  }
  function scrollToStart() { scroll.current?.scrollTo({ y: 0, animated: false }); }
  function navigate(next: Tab) { audio.stop(); setLesson(null); setSelectedTopic(null); setTab(next); scrollToStart(); }
  function selectTopic(name: string | null) { audio.stop(); setLesson(null); setSelectedTopic(name); setTab('Explore'); scrollToStart(); }
  function openLesson(next: Lesson) { audio.stop(); setSelectedTopic(next.topic); setLesson(next); scrollToStart(); }
  useEffect(() => () => audio.stop(), []);
  useEffect(() => { if (homeRequest > 0) navigate('Today'); }, [homeRequest]);
  useEffect(() => { if (model.saveError) scroll.current?.scrollTo({ y: 0, animated: false }); }, [model.saveError]);
  return <View style={s.app}><View style={[s.header, width < 600 && { paddingHorizontal: 12, paddingVertical: 8 }]}><View style={[s.headerInner, width < 600 && { gap: 6 }]}>
    <View style={[s.row, { gap: 8, maxWidth: '100%' }, compact && { width: '100%', justifyContent: 'space-between' }]}><BrandHome compact={width < 380} onPress={onHome} />{width >= 1100 && <Badge>LOCAL PREVIEW</Badge>}
      <CourseSwitch compact={width < 380} course={course} onChange={switchCourse} />
    </View>
    <View style={[s.nav, compact && { width: '100%', gap: 3 }]}>{tabs.map(name => <Button compact={compact} key={name} selected={tab === name} onPress={() => navigate(name)}>{name}</Button>)}</View>
  </View></View>
    {!wide && <TopicSidebar key={course} topics={topics} selected={selectedTopic} onSelect={selectTopic} compact />}
    <View style={{ flex: 1, width: '100%', maxWidth: 1440, alignSelf: 'center', flexDirection: 'row', minHeight: 0 }}>
    {wide && <TopicSidebar key={course} topics={topics} selected={selectedTopic} onSelect={selectTopic} compact={false} />}
    <ScrollView testID="learner-content" ref={scroll} style={{ flex: 1, minWidth: 0 }} keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1 }}><View style={[s.main, width < 600 && { padding: 16, paddingTop: 24 }]}>
      {model.loading || catalogue.loading ? <View style={s.card}><ActivityIndicator color={colors.ink} /><Text accessibilityLiveRegion="polite" style={s.body}>Opening your local learning notebook…</Text></View> : <>
        {!!model.loadError && <View style={s.error}><Text accessibilityRole="alert" style={s.heading}>Your learning data couldn’t be opened.</Text><Text style={s.body}>{model.loadError}</Text><Text style={s.body}>You can browse the bundled lessons. Saving and lesson progress need browser storage.</Text><Button onPress={() => void model.load()}>Retry opening storage</Button></View>}
        {!!model.saveError && <View style={s.error}><Text accessibilityRole="alert" style={s.heading}>This change hasn’t been confirmed as saved.</Text><Text style={s.body}>{model.saveError}</Text><Text style={s.muted}>Retry keeps the same event, so your practice won’t be counted twice.</Text><View style={s.row}><Button primary disabled={model.busy} onPress={model.retry}>Retry save</Button><Button disabled={model.busy} onPress={model.cancelWrite}>Dismiss and continue</Button></View></View>}
        {model.busy && <Text accessibilityLiveRegion="polite" style={s.muted}>Saving in this browser…</Text>}
        {lesson ? <LessonScreen key={`${lesson.id}.${lesson.revision}`} lesson={lesson} model={model}
            next={suggestion && suggestion.id !== lesson.id ? { title: suggestion.subtitle, open: () => openLesson(suggestion) } : undefined}
            onStage={scrollToStart} onExit={() => selectTopic(lesson.topic)} />
          : tab === 'Today' ? <Today lessons={lessons} model={model} onOpen={openLesson} onExplore={() => navigate('Explore')} />
            : tab === 'Explore' || tab === 'Practice' ? <>{tab === 'Practice' && active && course === 'fr-FR' && <FrenchPractice lessons={lessons} model={model} />}<TopicCatalogue key={course} course={course} lessons={lessons} model={model} onOpen={openLesson} practice={tab === 'Practice'} selectedTopic={selectedTopic} onSelectTopic={selectTopic} /></>
              : tab === 'Review' ? <Notebook key={course} course={course} model={courseModel} onExplore={() => navigate('Explore')} /> : <Profile course={course} model={model} catalogue={catalogue} onOpenEditor={onOpenEditor} />}
      </>}
    </View></ScrollView>
    </View>
  </View>;
}

function Today({ lessons, model, onOpen, onExplore }: { lessons: Lesson[]; model: LearningModel; onOpen: (lesson: Lesson) => void; onExplore: () => void }) {
  const { width } = useWindowDimensions();
  const { last, next, completed } = courseProgress(lessons, model.events);
  const suggested = next ?? last ?? lessons[0];
  if (!suggested) return <Text style={s.body}>No lessons available in this course.</Text>;
  const name = suggested.language === 'ja-JP' ? 'Japanese' : 'French';
  const recent = last && completed.has(last.id) && last !== suggested ? last : undefined;
  const progress = lessonProgress(suggested, model.events);
  const started = model.events.some(event => event.lessonId === suggested.id && event.revision === suggested.revision);
  return <View style={{ gap: 32 }}><View style={s.split}>
    <View style={[s.column, { justifyContent: 'center', paddingVertical: 18 }]}><Text style={s.eyebrow}>Small steps. Real conversations.</Text>
      <Text accessibilityRole="header" style={[s.hero, width < 500 ? { fontSize: 39, lineHeight: 43 } : { fontSize: 52, lineHeight: 57 }]}>A little {name}.{ '\n' }A little more{ '\n' }at home.</Text>
      <Text style={[s.body, { maxWidth: 430 }]}>Explore {groupLessonTopics(lessons).length} everyday topics, from your first words to advanced conversations.</Text>
      <View style={{ gap: 8 }}>
        <Text style={s.muted}>{completed.size} of {lessons.length} lessons completed</Text>
        <View style={s.progressTrack}><View style={[s.progressFill, { width: `${completed.size / lessons.length * 100}%` }]} /></View>
      </View>
      <View style={s.row}><Button primary onPress={() => onOpen(suggested)}>{progress.completed ? 'Revisit your lesson →' : started ? 'Continue your lesson →' : recent ? 'Start next lesson →' : suggested.id.startsWith('fr.greetings.') ? 'Start greetings practice →' : suggested.id === 'fr.restaurant.customer' ? 'Start restaurant practice →' : 'Start lesson →'}</Button><Button onPress={onExplore}>Explore lessons</Button></View>
      {recent && <View style={{ gap: 8, alignItems: 'flex-start' }}>
        <Text style={s.muted}>✓ Session completed and saved · {recent.subtitle}</Text>
        <Button onPress={() => onOpen(recent)}>Revisit your lesson →</Button>
      </View>}
    </View>
    <View style={[s.card, s.column, { backgroundColor: '#E8ECD9', padding: 28 }]}><View style={s.row}><Badge>YOUR NEXT EVERYDAY MOMENT</Badge><Badge>{stageLabel(suggested.level, suggested.language)}</Badge></View>
      {suggested.exercises ? <View style={[s.notice, { paddingVertical: 26, backgroundColor: colors.card, alignItems: 'center' }]}>
        <WordHeading entry={suggested.vocabulary[0]} />
        <Text style={s.body}>{suggested.vocabulary[0].meaning}</Text>
      </View> : <WordIllustration entry={suggested.vocabulary[1]} size={290} />}
      <Text style={s.heading}>{suggested.subtitle}</Text><Text style={s.body}>{suggested.exercises ? suggested.tip : suggested.outcome}</Text><View style={s.row}><Badge>{suggested.role}</Badge><Text style={s.muted}>{suggested.durationMinutes} min · {suggested.vocabulary.length} useful words</Text></View>
      <View style={s.divider} /><Text style={s.muted}>{progress.completed ? '✓ Session completed and saved' : `${progress.viewedIds.size} of ${suggested.vocabulary.length} words explored`} · {suggested.status === 'published' ? `Published revision ${suggested.revision}` : 'Draft preview'}</Text>
    </View>
  </View>
  </View>;
}

function Profile({ model, catalogue, onOpenEditor, course }: { course: Course; model: LearningModel; catalogue: ReturnType<typeof useCatalogue>; onOpenEditor: () => void }) {
  const completed = model.events.filter(event => event.activity === 'completion' && event.result === 'completed').length;
  return <View style={{ gap: 24 }}><Text style={s.eyebrow}>Your learning space</Text><Text accessibilityRole="header" style={s.title}>At your own pace.</Text><View style={s.card}><Text style={s.heading}>Both courses on this device</Text><Text style={s.body}>Learning {courseNames[course]} · English explanations · Six levels</Text><View style={s.row}><Badge>{completed} sessions completed</Badge><Badge>{model.notebook.length} notebook entries</Badge></View><Text style={s.muted}>Session completion records practice, not a language level or proficiency score.</Text></View>
    <View style={s.card}><Text style={s.heading}>Local curriculum workshop</Text><Text style={s.body}>Edit a draft, preview its saved revision, and review it before explicitly publishing to the local catalogue.</Text><Button onPress={onOpenEditor}>Open curriculum editor</Button></View>
    <View style={s.card}><Text style={s.heading}>Published lessons</Text><Text style={s.body}>Load owner-published local revisions into this browser. Draft edits stay in the workshop. Earlier practice and personal notes stay recorded when a new revision arrives.</Text><Button disabled={catalogue.busy} onPress={() => void catalogue.refreshPublished()}>{catalogue.busy ? 'Loading published lessons…' : 'Load published lessons'}</Button>{!!catalogue.error && <Text accessibilityRole="alert" style={s.body}>{catalogue.error}</Text>}{!!catalogue.message && <Text accessibilityLiveRegion="polite" style={s.body}>{catalogue.message}</Text>}</View>
    <OfflinePanel />
    <AudioPreferencesPanel />
    <GeneratedSpeechPanel />
    <BackupPanel />
    <View style={s.card}><Text style={s.heading}>About this preview</Text><Text style={s.body}>Your progress and notebook stay in this browser on this device. There is no account or sync. Clearing browser data removes these notes.</Text><Text style={s.body}>Bundled lessons don’t need the local API or an AI key. Listening uses a synthetic device voice when a matching language voice is available. You can always read and practise from the text.</Text><Text style={s.muted}>Draft lessons, photographs and illustrations still need owner review. Keep private learning backups separately; browser storage may be cleared or evicted.</Text>{Platform.OS === 'web' && <a href="/vocabulary-photos/credits.html" target="_blank" rel="noopener noreferrer" style={{ color: colors.ink, minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>Photo credits and licences</a>}</View>
  </View>;
}
