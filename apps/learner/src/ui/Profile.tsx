import { Platform, Text, View } from 'react-native';
import type { LearningEvent } from '@smartlingo/domain';
import { AudioPreferencesPanel } from '../audio/AudioPreferencesPanel';
import { GeneratedSpeechPanel } from '../audio/generated/GeneratedSpeechPanel';
import { BackupPanel } from '../backup/BackupPanel';
import { OfflinePanel } from '../offline/OfflinePanel';
import { Badge, Button } from './controls';
import { colors, styles as s } from './theme';

export function Profile({ events, notebookCount, catalogue, onOpenEditor }: {
  events: readonly LearningEvent[];
  notebookCount: number;
  catalogue: { busy: boolean; error: string; message: string; refreshPublished: () => Promise<void> };
  onOpenEditor: () => void;
}) {
  const completed = events.filter(event => event.activity === 'completion' && event.result === 'completed').length;
  return <View style={{ gap: 24 }}>
    <Text style={s.eyebrow}>Your learning space</Text>
    <Text accessibilityRole="header" style={s.title}>At your own pace.</Text>
    <View style={s.card}>
      <Text style={s.heading}>A local learner profile</Text>
      <Text style={s.body}>Learning French · English explanations · Beginner foundations</Text>
      <View style={s.row}><Badge>{completed} sessions completed</Badge><Badge>{notebookCount} notebook entries</Badge></View>
      <Text style={s.muted}>Session completion records practice, not a language level or proficiency score.</Text>
    </View>
    <View style={s.card}>
      <Text style={s.heading}>Local curriculum workshop</Text>
      <Text style={s.body}>Edit a draft, preview its saved revision, and review it before explicitly publishing to the local catalogue.</Text>
      <Button onPress={onOpenEditor}>Open curriculum editor</Button>
    </View>
    <View style={s.card}>
      <Text style={s.heading}>Published lessons</Text>
      <Text style={s.body}>Load owner-published local revisions into this browser. Draft edits stay in the workshop. Earlier practice and personal notes stay recorded when a new revision arrives.</Text>
      <Button disabled={catalogue.busy} onPress={() => void catalogue.refreshPublished()}>{catalogue.busy ? 'Loading published lessons…' : 'Load published lessons'}</Button>
      {!!catalogue.error && <Text accessibilityRole="alert" style={s.body}>{catalogue.error}</Text>}
      {!!catalogue.message && <Text accessibilityLiveRegion="polite" style={s.body}>{catalogue.message}</Text>}
    </View>
    <OfflinePanel />
    <AudioPreferencesPanel />
    <GeneratedSpeechPanel />
    <BackupPanel />
    <View style={s.card}>
      <Text style={s.heading}>About this preview</Text>
      <Text style={s.body}>Your progress and notebook stay in this browser on this device. There is no account or sync. Clearing browser data removes these notes.</Text>
      <Text style={s.body}>Bundled lessons don’t need the local API or an AI key. Listening uses a synthetic device voice when a French voice is available. You can always read and practise from the text.</Text>
      <Text style={s.muted}>Draft lessons, photographs and illustrations still need owner review. Keep private learning backups separately; browser storage may be cleared or evicted.</Text>
      {Platform.OS === 'web' && <a href="/vocabulary-photos/credits.html" target="_blank" rel="noopener noreferrer" style={{ color: colors.ink, minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>Photo credits and licences</a>}
    </View>
  </View>;
}
