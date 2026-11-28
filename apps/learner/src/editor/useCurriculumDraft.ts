import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { lessonSchema, type Lesson, type LessonPreview } from '@smartlingo/domain';
import { audio } from '../audio';
import { ContentApiError, localContentApi } from '../content/api';

type Navigation = { kind: 'select'; lesson: Lesson } | { kind: 'reload' };
type Problem = { kind: 'validation' | 'conflict' | 'request'; message: string };
const editableDraft = (lesson: Lesson): Lesson => ({ ...lesson, status: 'draft' });

export function useCurriculumDraft(scrollToTop: () => void) {
  const [catalogue, setCatalogue] = useState<Lesson[]>([]);
  const [saved, setSaved] = useState<Lesson | null>(null);
  const [draft, setDraft] = useState<Lesson | null>(null);
  const [durationText, setDurationText] = useState('');
  const [pending, setPending] = useState<'load' | 'edit' | null>('load');
  const [problem, setProblem] = useState<Problem | null>(null);
  const [message, setMessage] = useState('');
  const [preview, setPreview] = useState<LessonPreview | null>(null);
  const [reviewed, setReviewed] = useState(false);
  const [navigation, setNavigation] = useState<Navigation | null>(null);
  const inFlight = useRef(false);
  // Invalidate receipts on exit while the draft form stays mounted.
  const previewGeneration = useRef(0);
  const dirty = useMemo(() => !!draft && !!saved && (
    durationText !== String(saved.durationMinutes) || JSON.stringify(draft) !== JSON.stringify(editableDraft(saved))
  ), [draft, durationText, saved]);

  const resetReview = useCallback(() => {
    previewGeneration.current++;
    setPreview(null);
    setReviewed(false);
  }, []);

  const closePreview = useCallback(() => {
    audio.stop();
    resetReview();
  }, [resetReview]);

  const showForm = useCallback((lesson: Lesson | null) => {
    setSaved(lesson);
    setDraft(lesson ? editableDraft(lesson) : null);
    setDurationText(lesson ? String(lesson.durationMinutes) : '');
  }, []);

  const select = useCallback((lesson: Lesson) => {
    showForm(lesson);
    resetReview();
    setMessage('');
    setProblem(null);
    setNavigation(null);
    scrollToTop();
  }, [resetReview, scrollToTop, showForm]);

  const report = useCallback((failure: unknown) => {
    setProblem({
      kind: failure instanceof ContentApiError && failure.status === 409 ? 'conflict' : 'request',
      message: failure instanceof Error ? failure.message : 'The local API request failed. Your form has been kept.',
    });
    scrollToTop();
  }, [scrollToTop]);

  const loadLatest = useCallback(async (selectedId?: string) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setPending('load');
    setProblem(null);
    try {
      const lessons = await localContentApi.listLessons();
      setCatalogue(lessons);
      const selected = lessons.find(lesson => lesson.id === selectedId) ?? lessons[0];
      if (selected) select(selected);
      else {
        showForm(null);
        resetReview();
      }
    } catch (failure) {
      report(failure);
    } finally {
      inFlight.current = false;
      setPending(null);
    }
  }, [report, resetReview, select, showForm]);

  useEffect(() => { void loadLatest(); }, [loadLatest]);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const resetOnLeave = (event: HashChangeEvent) => {
      if (new URL(event.newURL).hash !== '#editor') closePreview();
    };
    window.addEventListener('hashchange', resetOnLeave);
    return () => window.removeEventListener('hashchange', resetOnLeave);
  }, [closePreview]);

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
    showForm(lesson);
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
    inFlight.current = true;
    setPending('edit');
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
      inFlight.current = false;
      setPending(null);
    }
  }

  async function previewDraft() {
    if (!saved || dirty || saved.status !== 'draft' || problem?.kind === 'conflict' || inFlight.current) return;
    inFlight.current = true;
    setPending('edit');
    setProblem(null);
    resetReview();
    const generation = previewGeneration.current;
    const isCurrent = () => generation === previewGeneration.current
      && (typeof window === 'undefined' || window.location.hash === '#editor');
    try {
      const result = await localContentApi.previewDraft(saved.id, saved.revision);
      if (!isCurrent()) return;
      setPreview(result);
      setMessage('Saved-revision preview opened. Practice here is temporary and separate from learner history.');
    } catch (failure) {
      if (isCurrent()) report(failure);
    } finally {
      inFlight.current = false;
      setPending(null);
    }
  }

  async function publishDraft() {
    if (!saved || !preview || !reviewed || dirty || problem?.kind === 'conflict' || inFlight.current) return;
    inFlight.current = true;
    setPending('edit');
    setProblem(null);
    setMessage('');
    try {
      const published = await localContentApi.publishDraft(saved.id, saved.revision, preview.previewToken);
      recordRevision(published);
      resetReview();
      setMessage(`Published revision ${published.revision} to the local catalogue. Return to learning, open Profile, and load published lessons to use it.`);
      scrollToTop();
    } catch (failure) {
      resetReview();
      report(failure);
    } finally {
      inFlight.current = false;
      setPending(null);
    }
  }

  function navigate(next: Navigation) {
    if (next.kind === 'select') select(next.lesson);
    else void loadLatest(saved?.id);
  }

  function requestNavigation(next: Navigation) {
    if (inFlight.current) return;
    if (dirty) {
      setNavigation(next);
      scrollToTop();
    } else navigate(next);
  }

  function discardAndNavigate() {
    if (!navigation) return;
    setNavigation(null);
    navigate(navigation);
  }

  async function saveAndNavigate() {
    if (navigation?.kind === 'select' && await saveDraft()) navigate(navigation);
  }

  return {
    catalogue, saved, draft, durationText, loading: pending === 'load', busy: pending === 'edit',
    problem, message, preview, reviewed, navigation, dirty, closePreview, loadLatest, change, changeDuration,
    saveDraft, previewDraft, publishDraft,
    toggleReviewed: () => setReviewed(current => !current),
    reloadSelected: () => requestNavigation({ kind: 'reload' }),
    selectLesson: (lesson: Lesson) => requestNavigation({ kind: 'select', lesson }),
    keepEditing: () => setNavigation(null),
    discardAndNavigate, saveAndNavigate,
  };
}
