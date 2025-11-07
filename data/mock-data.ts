import { FileText, Briefcase, FileLock, PenTool } from 'lucide-react';
import type { DocumentTemplate, UserDocument } from '@/lib/types';

export const templates: DocumentTemplate[] = [
  {
    id: 'lease-agreement',
    name: 'Lease Agreement',
    description: 'Create a comprehensive residential lease for your property.',
    icon: FileText,
  },
  {
    id: 'job-agreement',
    name: 'Job Agreement',
    description: 'Formalize an employment offer with a detailed job agreement.',
    icon: Briefcase,
  },
  {
    id: 'nda',
    name: 'Non-Disclosure Agreement',
    description: 'Protect sensitive information with a standard NDA.',
    icon: FileLock,
  },
  {
    id: 'freelance-contract',
    name: 'Freelance Contract',
    description: 'Outline terms, deliverables, and payment for freelance work.',
    icon: PenTool,
  },
];

export const userDocuments: UserDocument[] = [
  {
    id: 'doc-123',
    name: 'Oak St. Apartment Lease',
    templateId: 'lease-agreement',
    createdAt: '2024-07-15T14:30:00Z',
    status: 'Completed',
  },
  {
    id: 'doc-124',
    name: 'Software Engineer Offer',
    templateId: 'job-agreement',
    createdAt: '2024-07-20T10:00:00Z',
    status: 'Draft',
  },
  {
    id: 'doc-125',
    name: 'Project Alpha NDA',
    templateId: 'nda',
    createdAt: '2024-07-18T09:00:00Z',
    status: 'Completed',
  },
  {
    id: 'doc-126',
    name: 'Website Redesign Contract',
    templateId: 'freelance-contract',
    createdAt: '2024-07-21T11:45:00Z',
    status: 'Draft',
  },
];
