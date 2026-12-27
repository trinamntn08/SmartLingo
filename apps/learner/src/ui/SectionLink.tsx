import { Button } from './controls';
import type { IconName } from './Icon';

// Sections stay mounted so jumping between tools never resets a form or a pending download.
export function SectionLink({ target, title, icon }: { target: string; title: string; icon: IconName }) {
  function jump() {
    const section = document.getElementById(target);
    if (!section) return;
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
    section.scrollIntoView({ block: 'start' });
  }
  return <Button icon={icon} onPress={jump}>{title}</Button>;
}
