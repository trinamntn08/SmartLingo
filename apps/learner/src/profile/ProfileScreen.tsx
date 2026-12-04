import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { languageNames, type TargetLanguage } from '@smartlingo/domain';
import { RecordingCredits } from '../audio/japanese/RecordingCredits';
import { AudioPreferencesPanel } from '../audio/AudioPreferencesPanel';
import { GeneratedSpeechPanel } from '../audio/generated/GeneratedSpeechPanel';
import { BackupPanel } from '../backup/BackupPanel';
import type { useCatalogue } from '../content/useCatalogue';
import { OfflinePanel } from '../offline/OfflinePanel';
import { isAndroidApp } from '../platform/runtime';
import { Button } from '../ui/controls';
import { Disclosure } from '../ui/Disclosure';
import { colors, designTokens, styles as s } from '../ui/theme';
import type { LearningModel } from '../ui/useLearning';
import { Icon } from '../ui/Icon';
import { toolsStyles as t } from '../ui/learnerToolsStyles';

interface ProfileScreenProps {
  language: TargetLanguage;
  model: LearningModel;
  catalogue: ReturnType<typeof useCatalogue>;
  onOpenEditor: () => void;
  onChangeLanguage?: () => void;
  languageChangeDisabled?: boolean;
}

export function ProfileScreen({ catalogue, onOpenEditor, language, model, onChangeLanguage, languageChangeDisabled }: ProfileScreenProps) {
  const android = isAndroidApp();
  const { width } = useWindowDimensions();
  const wide = width >= designTokens.layout.desktopNavBreakpoint;
  return <View style={profile.page}>
    <Text accessibilityRole="header" aria-level={1} style={[s.title, width < designTokens.layout.compactBreakpoint && s.compactTitle]}>Profile</Text>
    <View style={[profile.layout, wide && profile.wide]}>
    <View style={[profile.language, wide && profile.languageRail]}>
      <View style={t.stack}>
        <View style={s.row}><Icon name="globe" color={colors.primary} /><Text style={s.eyebrow}>Study language</Text></View>
        <Text style={s.heading}>{languageNames[language]}</Text>
      </View>
      {onChangeLanguage && <Button compact onPress={onChangeLanguage} disabled={languageChangeDisabled}>Switch language</Button>}
    </View>
    <View style={[profile.sections, wide && { flex: 1 }]}>
    <Disclosure key={`audio-${language}`} title="Audio & pronunciation" description={android ? 'Device voices, playback speed and pronunciation.' : 'Playback speed, voice choices and saved audio.'} compact icon="speaker">
      <AudioPreferencesPanel language={language} />
      {!android && language === 'fr-FR' && <GeneratedSpeechPanel />}
    </Disclosure>
    <Disclosure title="Offline & backups" description={android ? 'Save or restore a private learning backup.' : 'Download lessons, save a backup or restore a file.'} compact icon="offline">
      <Text style={s.muted}>{android
        ? 'French and Japanese lessons are bundled for offline study.'
        : 'Offline downloads include French and Japanese.'} Back up both languages before clearing storage or changing devices.</Text>
      {!android && <OfflinePanel />}
      <BackupPanel />
    </Disclosure>
    {!android && <Disclosure title="Curriculum tools" description="Edit local drafts and load published lessons." compact icon="book">
      <Button onPress={onOpenEditor}>Open curriculum editor</Button>
      <Button disabled={catalogue.busy} onPress={() => void catalogue.refreshPublished()}>{catalogue.busy ? 'Loading published lessons…' : 'Load published lessons'}</Button>
      {!!catalogue.error && <Text accessibilityRole="alert" style={s.body}>{catalogue.error}</Text>}
      {!!catalogue.message && <Text accessibilityLiveRegion="polite" style={s.body}>{catalogue.message}</Text>}
    </Disclosure>}
    <Disclosure title="About SmartLingo" description={language === 'ja-JP' ? 'Learning data and recording credits.' : 'Learning data and draft lessons.'} compact icon="book">
      <Text style={s.body}>Your progress and notebook stay on this device.</Text>
      {!model.loadError && <Text style={s.muted}>{model.notebook.length} saved {model.notebook.length === 1 ? 'word' : 'words'} in {languageNames[language]}</Text>}
      {language === 'ja-JP' && <>
        <RecordingCredits />
        <Text style={s.muted}>Synthetic Japanese clips use VOICEVOX:四国めたん.</Text>
      </>}
      <Text style={s.muted}>Bundled lessons are drafts. Completion records practice.</Text>
    </Disclosure>
    </View>
    </View>
  </View>;
}

const profile = StyleSheet.create({
  page: { width: '100%', maxWidth: 1040, alignSelf: 'center', gap: 20 },
  layout: { gap: 16 },
  wide: { flexDirection: 'row', alignItems: 'flex-start', gap: 28 },
  language: { backgroundColor: colors.brandTint, borderRadius: designTokens.radius.lg, padding: 18,
    flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 },
  languageRail: { width: 240, flexDirection: 'column', alignItems: 'flex-start', padding: 24, gap: 24 },
  sections: { minWidth: 0, gap: 10 },
});
