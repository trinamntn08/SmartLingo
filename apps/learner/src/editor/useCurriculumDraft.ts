import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { lessonSchema, type Lesson, type LessonPreview } from '@smartlingo/domain';
import { useNavigation } from '../app/WebNavigation';
import { ContentApiError, localContentApi } from '../content/api';

type Navigation = { kind: 'select'; lesson: Lesson } | { kind: 'reload' };
type UnsavedForm = { saved: Lesson; draft: Lesson; duration: string };
type Problem = { kind: 'validation' | 'conflict' | 'request'; message: string };
const editableDraft = (lesson: Lesson): Lesson => ({ ...lesson, status: 'draft' });

export function useCurriculumDraft(scrollToTop: () => void) {
  const { route, visit, navigate, backTo, registerBlock } = useNavigation();
  const editorRoute = route.kind === 'editor' ? route : undefined;
  const requestedId = editorRoute?.lessonId;
  const [catalogue, setCatalogue] = useState<Lesson[]>([]);
  const [saved, setSaved] = useState<Lesson | null>(null);
  const [draft, setDraft] = useState<Lesson | null>(null);
  const [durationText, setDurationText] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [message, setMessage] = useState('');
  const [preview, setPreview] = useState<LessonPreview | null>(null);
  const [reviewed, setReviewed] = useState(false);
  const [navigation, setNavigation] = useState<Navigation | null>(null);
  const inFlight = useRef(false);
  const routeGeneration = useRef(0);
  const unsavedForms = useRef(new Map<string, UnsavedForm>());
  const dirty = useMemo(() => !!draft && !!saved && (
    durationText !== String(saved.durationMinutes) || JSON.stringify(draft) !== JSON.stringify(editableDraft(saved))
  ), [draft, durationText, saved]);
  const knownLesson = !requestedId || catalogue.some(lesson => lesson.id === requestedId);
  const previewOpen = !!saved && requestedId === saved.id && editorRoute?.revision === saved.revision && saved.status === 'draft';
  const receipt = previewOpen && !dirty && preview?.lesson.id === saved.id && preview.lesson.revision === saved.revision ? preview : null;

  function resetReview() {
    setPreview(null);
    setReviewed(false);
  }

  function select(lesson: Lesson) {
    const unsaved = unsavedForms.current.get(lesson.id);
    unsavedForms.current.delete(lesson.id);
    setSaved(unsaved?.saved ?? lesson);
    setDraft(unsaved?.draft ?? editableDraft(lesson));
    setDurationText(unsaved?.duration ?? String(lesson.durationMinutes));
    resetReview();
    setMessage('');
    setProblem(null);
    setNavigation(null);
    scrollToTop();
  }

  function openLesson(lesson: Lesson) {
    select(lesson);
    navigate({ kind: 'editor', lessonId: lesson.id });
  }

  function closePreview() {
    if (!saved) return;
    resetReview();
    backTo({ kind: 'editor', lessonId: saved.id }, previous => previous.kind === 'editor' && !previous.revision && (!previous.lessonId || previous.lessonId === saved.id));
  }

  function report(failure: unknown) {
    setProblem({
      kind: failure instanceof ContentApiError && failure.status === 409 ? 'conflict' : 'request',
      message: failure instanceof Error ? failure.message : 'The local API request failed. Your form has been kept.',
    });
    scrollToTop();
  }

  async function loadLatest(selectedId?: string) {
    if (inFlight.current) return;
    inFlight.current = true;
    setLoading(true);
    setProblem(null);
    try {
      const lessons = await localContentApi.listLessons();
      setCatalogue(lessons);
      const selected = selectedId ? lessons.find(lesson => lesson.id === selectedId) : lessons[0];
      if (selected) select(selected);
      else {
        setSaved(null);
        setDraft(null);
        resetReview();
      }
    } catch (failure) {
      report(failure);
    } finally {
      inFlight.current = false;
      setLoading(false);
    }
  }

  useEffect(() => { void loadLatest(requestedId); }, []);
  useEffect(() => {
    if (!editorRoute || loading || busy) return;
    const selected = requestedId ? catalogue.find(lesson => lesson.id === requestedId) : catalogue[0];
    if (!selected || selected.id === saved?.id) return;
    if (dirty && saved && draft) unsavedForms.current.set(saved.id, { saved, draft, duration: durationText });
    select(selected);
  }, [editorRoute, loading, busy, catalogue, requestedId, saved, draft, dirty, durationText]);
  useEffect(() => { if (!previewOpen) resetReview(); }, [previewOpen]);
  // Invalidate pending receipts when leaving a visit, including visits restored by Back or Forward.
  useLayoutEffect(() => () => { routeGeneration.current++; }, [visit]);
  useEffect(() => {
    if (typeof window === 'undefined' || (!dirty && !unsavedForms.current.size)) return;
    function preserveDraft(event: BeforeUnloadEvent) { event.preventDefault(); event.returnValue = ''; }
    window.addEventListener('beforeunload', preserveDraft);
    return () => window.removeEventListener('beforeunload', preserveDraft);
  }, [dirty, visit]);
  useEffect(() => () => registerBlock(false, 'editor'), []);

  function startWrite() {
    inFlight.current = true;
    registerBlock(true, 'editor');
    setBusy(true);
  }
  function finishWrite() {
    inFlight.current = false;
    registerBlock(false, 'editor');
    setBusy(false);
  }

  function clearReviewAfterEdit() {
    resetReview();
    setMessage('');
    if (problem?.kind === 'validation') setProblem(null);
  }

  function change(next: Lesson) {
    setDraft(next);
    clearReviewAfterEdit();
  }

  function changeDuration(value: string) {
    setDurationText(value);
    clearReviewAfterEdit();
  }

  function showValidation(message: string) {
    setProblem({ kind: 'validation', message });
    scrollToTop();
  }

  function recordRevision(lesson: Lesson) {
    setSaved(lesson);
    setDraft(editableDraft(lesson));
    setDurationText(String(lesson.durationMinutes));
    setCatalogue(current => current.map(item => item.id === lesson.id ? lesson : item));
  }

  async function saveDraft(): Promise<boolean> {
    if (!draft || !saved || problem?.kind === 'conflict' || inFlight.current) return false;
    const duration = durationText.trim();
    const durationMinutes = /^[0-9]+$/.test(duration) ? Number(duration) : Number.NaN;
    if (!Number.isInteger(durationMinutes) || durationMinutes < 1 || durationMinutes > 60) {
      showValidation('Estimated duration must be a whole number from 1 to 60 minutes. Correct this field before saving.');
      return false;
    }
    const parsed = lessonSchema.safeParse({ ...draft, durationMinutes });
    if (!parsed.success) {
      showValidation('Required fields need text; word notes may be empty. Meanings allow up to 500 characters, French examples up to 1,000, and other editable fields up to 2,000. Check the form before saving.');
      return false;
    }
    startWrite();
    setProblem(null);
    setMessage('');
    resetReview();
    try {
      const lesson = await localContentApi.saveDraft(parsed.data, saved.revision);
      recordRevision(lesson);
      setMessage(`Draft revision ${lesson.revision} saved locally. Preview this revision before publishing.`);
      return true;
    } catch (failure) {
      report(failure);
      return false;
    } finally {
      finishWrite();
    }
  }

  async function previewDraft() {
    if (!saved || dirty || saved.status !== 'draft' || problem?.kind === 'conflict' || inFlight.current) return;
    const generation = routeGeneration.current;
    startWrite();
    setProblem(null);
    resetReview();
    try {
      const result = await localContentApi.previewDraft(saved.id, saved.revision);
      if (routeGeneration.current !== generation) return;
      setPreview(result);
      navigate({ kind: 'editor', lessonId: saved.id, revision: saved.revision }, { afterSave: true });
      setMessage('Saved-revision preview opened. Practice here is temporary and separate from learner history.');
    } catch (failure) {
      if (routeGeneration.current === generation) report(failure);
    } finally {
      finishWrite();
    }
  }

  async function publishDraft() {
    if (!saved || !receipt || !reviewed || dirty || problem?.kind === 'conflict' || inFlight.current) return;
    startWrite();
    setProblem(null);
    setMessage('');
    try {
      const published = await localContentApi.publishDraft(saved.id, saved.revision, receipt.previewToken);
      recordRevision(published);
      resetReview();
      setMessage(`Published revision ${published.revision} to the local catalogue. Return to learning, open Profile, and load published lessons to use it.`);
      navigate({ kind: 'editor', lessonId: published.id }, { replace: true, afterSave: true });
      scrollToTop();
    } catch (failure) {
      resetReview();
      report(failure);
    } finally {
      finishWrite();
    }
  }

  function navigateDraft(next: Navigation) {
    if (next.kind === 'select') openLesson(next.lesson);
    else void loadLatest(saved?.id);
  }

  function requestNavigation(next: Navigation) {
    if (inFlight.current) return;
    if (dirty) {
      setNavigation(next);
      scrollToTop();
    } else navigateDraft(next);
  }

  function discardAndNavigate() {
    if (!navigation) return;
    setNavigation(null);
    navigateDraft(navigation);
  }

  async function saveAndNavigate() {
    if (navigation?.kind === 'select' && await saveDraft()) navigateDraft(navigation);
  }

  return {
    catalogue, saved, draft, durationText, loading, busy, problem, message, reviewed, navigation, dirty,
    knownLesson, previewOpen, receipt, requestedId, previewRevision: editorRoute?.revision, visit,
    closePreview, loadLatest, change, changeDuration, saveDraft, previewDraft, publishDraft,
    toggleReviewed: () => setReviewed(current => !current),
    reloadSelected: () => requestNavigation({ kind: 'reload' }),
    selectLesson: (lesson: Lesson) => requestNavigation({ kind: 'select', lesson }),
    keepEditing: () => setNavigation(null),
    openCatalogue: () => navigate({ kind: 'editor' }),
    discardAndNavigate, saveAndNavigate,
  };
}
