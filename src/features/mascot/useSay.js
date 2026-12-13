import { useLanguage } from '../../i18n/useLanguage';
import { useMascot } from './useMascot';

// say({ en, 'zh-TW' }) -> text in the current language, with {name} filled in.
export function useSay() {
  const { localize } = useLanguage();
  const { profile } = useMascot();
  return (field) => localize(field).replaceAll('{name}', profile.name);
}