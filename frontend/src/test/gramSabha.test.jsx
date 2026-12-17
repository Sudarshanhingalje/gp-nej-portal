import { describe, it, expect, beforeEach } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from '../i18n';
import { useUiStore } from '../stores/uiStore';
import { GramSabhaBook } from '../features/gramSabha/GramSabhaBook';
import { GRAM_SABHA_RECORDS } from '../data/gramSabhaRecords';

function renderBook() {
  return render(
    <I18nextProvider i18n={i18n}>
      <MemoryRouter>
        <GramSabhaBook />
      </MemoryRouter>
    </I18nextProvider>
  );
}

describe('Gram Sabha Ledger Book', () => {
  beforeEach(async () => {
    useUiStore.getState().setLanguage('mr');
    await i18n.changeLanguage('mr');
  });

  it('renders 2026 default page, flips pages, shows 2024 extra meeting, and translates to English', async () => {
    const user = userEvent.setup();
    renderBook();

    expect(GRAM_SABHA_RECORDS).toHaveLength(21);
    expect(screen.getByText(/प्रजासत्ताक दिन ग्रामसभा/)).toBeInTheDocument();
    expect(screen.getByText(/मा\. श्रीम\. एस\. एस\. शेळके/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /पुढची/i }));
    expect(screen.getByText(/महाराष्ट्र दिन ग्रामसभा/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '२०२४' }));
    await user.click(screen.getByRole('button', { name: /१२ डिसेंबर ★/i }));
    expect(screen.getByText(/विशेष ग्रामसभा – पाणी योजना/)).toBeInTheDocument();
    expect(screen.getByText('अतिरिक्त')).toBeInTheDocument();

    await act(async () => {
      useUiStore.getState().setLanguage('en');
      await i18n.changeLanguage('en');
    });

    expect(await screen.findByText(/Special Gram Sabha – Water Scheme/)).toBeInTheDocument();
    expect(screen.getByText('Special')).toBeInTheDocument();
  });
});
