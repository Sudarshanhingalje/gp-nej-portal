import { create } from 'zustand';
import { NOTICES_DATA } from '../data/notices';
import { WORKS_DATA } from '../data/programs';

const DEMO_APPLICATIONS = [
  {
    id: 'NEJ-APP-101',
    date: '2026-12-01',
    type: { mr: 'रहिवासी दाखला (नमुना)', en: 'Residence Certificate (Sample)', hi: 'निवास प्रमाणपत्र (नमूना)' },
    status: 'under_review',
    officer: { mr: 'ग्रामपंचायत कार्यालय (नमुना)', en: 'Gram Panchayat Office (Sample)', hi: 'ग्राम पंचायत कार्यालय (नमूना)' },
    note: { mr: 'कागदपत्र पडताळणी सुरू आहे.', en: 'Document verification is in progress.', hi: 'दस्तावेज़ सत्यापन प्रगति पर है।' },
  },
  {
    id: 'NEJ-APP-102',
    date: '2026-11-24',
    type: { mr: 'नवीन नळजोडणी अर्ज (नमुना)', en: 'New Tap Connection (Sample)', hi: 'नया नल कनेक्शन (नमूना)' },
    status: 'approved',
    officer: { mr: 'पाणीपुरवठा विभाग (नमुना)', en: 'Water Supply Dept (Sample)', hi: 'जल आपूर्ति विभाग (नमूना)' },
    note: { mr: 'अर्ज मंजूर; कार्यालयाशी संपर्क साधा.', en: 'Approved; please contact GP office.', hi: 'आवेदन स्वीकृत; कार्यालय से संपर्क करें।' },
  },
];

export const usePortalStore = create((set) => ({
  notices: NOTICES_DATA,
  works: WORKS_DATA,
  applications: DEMO_APPLICATIONS,
  complaints: [],
  qrConfig: {
    mode: 'separate', // 'separate' | 'single'
    propertyQrDataUrl: '',
    waterQrDataUrl: '',
    upiNote: 'GP NEJ OFFICIAL (SAMPLE)',
  },

  addNotice: (notice) =>
    set((state) => ({
      notices: [notice, ...state.notices],
    })),

  togglePinNotice: (id) =>
    set((state) => ({
      notices: state.notices.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)),
    })),

  toggleArchiveNotice: (id) =>
    set((state) => ({
      notices: state.notices.map((n) => (n.id === id ? { ...n, archived: !n.archived } : n)),
    })),

  updateQrConfig: (patch) =>
    set((state) => ({
      qrConfig: { ...state.qrConfig, ...patch },
    })),

  addComplaint: (complaint) =>
    set((state) => ({
      complaints: [complaint, ...state.complaints],
    })),

  updateComplaintStatus: (id, status, actionNote) =>
    set((state) => ({
      complaints: state.complaints.map((c) =>
        c.id === id ? { ...c, status, actionNote } : c
      ),
    })),

  updateApplicationStatus: (id, status) =>
    set((state) => ({
      applications: state.applications.map((a) => (a.id === id ? { ...a, status } : a)),
    })),
}));
