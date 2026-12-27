import { Platform, Text, View } from 'react-native';
import { AudioPreferencesPanel } from '../audio/AudioPreferencesPanel';
import { GeneratedSpeechPanel } from '../audio/generated/GeneratedSpeechPanel';
import { BackupPanel } from '../backup/BackupPanel';
import type { useCatalogue } from '../content/useCatalogue';
import { OfflinePanel } from '../offline/OfflinePanel';
import { Button } from './controls';
import { Icon } from './Icon';
import { SectionLink } from './SectionLink';
import { colors, styles as s } from './theme';
import type { LearningModel } from './useLearning';

type Props = { model: LearningModel; catalogue: ReturnType<typeof useCatalogue>; onOpenEditor: () => void };

export function Profile({ model, catalogue, onOpenEditor }: Props) {
  const completed = model.events.filter(event => event.activity === 'completion' && event.result === 'completed').length;
  return <View nativeID="profile-top" style={{ gap: 24, width: '100%', maxWidth: 960, alignSelf: 'center' }}>
    <View style={{ gap: 8 }}>
      <Text accessibilityRole="header" style={s.title}>Profile & settings</Text>
      <Text style={s.body}>Manage your French course, audio and data on this device.</Text>
    </View>
    <View style={[s.card, { backgroundColor: colors.mint, borderColor: '#D6E8DC' }]}>
      <View style={[s.row, { flexWrap: 'nowrap', gap: 16 }]}>
        <View style={{ width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.card }}>
          <Icon name="user" size={26} color={colors.forest} />
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={s.heading}>My French</Text>
          <Text style={s.body}>English explanations · Foundations to A2</Text>
        </View>
      </View>
      {!model.loadError && <Text style={[s.body, { fontWeight: '600', color: colors.forest }]}>{completed} sessions completed · {model.notebook.length} notebook entries</Text>}
      <Text style={s.muted}>Your notebook and practice history stay in this browser. Download a backup before switching devices or clearing browser data.</Text>
    </View>
    {Platform.OS === 'web' && <View style={s.row}>
      <SectionLink target="voice" icon="volume" title="French voice" />
      <SectionLink target="saved-audio" icon="headphones" title="Neural audio" />
      <SectionLink target="downloads" icon="download" title="Offline lessons" />
      <SectionLink target="backup" icon="backup" title="Backup & restore" />
      <SectionLink target="curriculum" icon="book" title="Curriculum" />
    </View>}
    <View nativeID="voice"><AudioPreferencesPanel /></View>
    <View nativeID="saved-audio"><GeneratedSpeechPanel /></View>
    <View nativeID="downloads"><OfflinePanel /></View>
    <View nativeID="backup"><BackupPanel /></View>
    <View nativeID="curriculum" style={{ gap: 14 }}>
      <Text accessibilityRole="header" style={s.heading}>Local curriculum</Text>
      <View style={s.split}>
        <View style={[s.card, s.column]}>
          <Icon name="book" color={colors.forest} size={24} />
          <Text accessibilityRole="header" style={s.heading}>Published lessons</Text>
          <Text style={s.body}>Get the latest lessons published by the local editor. Your earlier practice and personal notes stay saved.</Text>
          <View style={{ alignItems: 'flex-start', marginTop: 'auto' }}>
            <Button icon="refresh" disabled={catalogue.busy} onPress={() => void catalogue.refreshPublished()}>{catalogue.busy ? 'Loading published lessons…' : 'Load published lessons'}</Button>
          </View>
          {!!catalogue.error && <Text accessibilityRole="alert" style={[s.body, { color: colors.danger }]}>{catalogue.error}</Text>}
          {!!catalogue.message && <Text accessibilityLiveRegion="polite" style={s.body}>{catalogue.message}</Text>}
        </View>
        <View style={[s.card, s.column]}>
          <Icon name="pen" color={colors.forest} size={24} />
          <Text accessibilityRole="header" style={s.heading}>Curriculum workshop</Text>
          <Text style={s.body}>For course authors. Edit, preview and review drafts before publishing them to the local catalogue.</Text>
          <View style={{ alignItems: 'flex-start', marginTop: 'auto' }}>
            <Button trailingIcon="arrowRight" onPress={onOpenEditor}>Open curriculum editor</Button>
          </View>
        </View>
      </View>
    </View>
    <View style={{ gap: 12 }}>
      <Text accessibilityRole="header" style={s.heading}>About this preview</Text>
      <Text style={s.muted}>Bundled lessons work without the local server. Progress records practice and doesn’t measure proficiency. Draft lessons, photos and illustrations still need owner review.</Text>
      {Platform.OS === 'web' && <View style={[s.row, { justifyContent: 'space-between' }]}>
        <a href="/vocabulary-photos/credits.html" target="_blank" rel="noopener noreferrer" style={{ color: colors.forest, fontWeight: 600, minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>Photo credits and licences</a>
        <SectionLink target="profile-top" icon="settings" title="Back to settings" />
      </View>}
    </View>
  </View>;
}
