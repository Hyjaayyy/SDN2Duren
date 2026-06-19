import { useSchoolSettings as useSettingsFromContext } from '../contexts/SettingsContext';

export function useSchoolSettings() {
  return useSettingsFromContext();
}
