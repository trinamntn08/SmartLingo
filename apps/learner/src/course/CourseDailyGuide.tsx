import { useState } from 'react';
import { Text, View } from 'react-native';
import type { CourseStudyGuide } from '@smartlingo/content';
import { Button } from '../ui/controls';
import { styles as s } from '../ui/theme';

export function CourseDailyGuide({ guide }: { guide: CourseStudyGuide }) {
  const [expanded, setExpanded] = useState(false);
  const hasDetails = guide.preparation || guide.review || !!guide.details?.length;
  return <View testID="course-daily-guide" style={[s.notice, { gap: 10 }]}>
    <Text accessibilityRole="header" style={s.heading}>Today’s Can-dos</Text>
    {guide.objectives.map(objective => <Text key={objective} style={s.body}>{objective}</Text>)}
    {hasDetails && <Button compact expanded={expanded} onPress={() => setExpanded(value => !value)}>
      {expanded ? 'Hide study guidance' : 'Show study guidance'}
    </Button>}
    {expanded && <View style={{ gap: 12 }}>
      {guide.preparation && <Text style={s.body}>{guide.preparation}</Text>}
      {guide.details?.map(({ label, text }) => <Text key={label} style={s.body}>{label}: {text}</Text>)}
      {guide.review && <Text style={s.muted}>{guide.review}</Text>}
    </View>}
  </View>;
}
