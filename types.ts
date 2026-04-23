export type TabID = 'chat' | 'ods' | 'multitude' | 'esg';

export interface TabInfo {
  id: TabID;
  label: string;
  icon: string; // lucide icon name or similar
}
