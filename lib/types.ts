import type { LucideIcon } from 'lucide-react';

export type DocumentTemplate = {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
};

export type UserDocument = {
  id: string;
  name: string;
  templateId: string;
  createdAt: string;
  status: 'Draft' | 'Completed';
};
