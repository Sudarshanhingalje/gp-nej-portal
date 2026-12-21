import { describe, it, expect, beforeEach } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { I18nextProvider } from 'react-i18next';
import i18n from '../i18n';
import { useUiStore } from '../stores/uiStore';
import { SCHEMES_DETAIL_DATA } from '../data/schemes';
import { FinanceSection } from '../features/finance/FinanceSection';
import { NoticeBoard } from '../features/notices/NoticeBoard';
import ContactPage from '../pages/ContactPage';

function renderWithProviders(ui) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <I18nextProvider i18n={i18n}>
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>{ui}</MemoryRouter>
      </QueryClientProvider>
    </I18nextProvider>
  );
}

describe('GP Nej Schemes, Finance, Quarterly Notices & Village Directory', () => {
  beforeEach(async () => {
    useUiStore.getState().setLanguage('mr');
    await i18n.changeLanguage('mr');
  });

  it('includes Jalyukt Shivar 2.0, Biogas, and Rural Employment schemes', () => {
    const ids = SCHEMES_DETAIL_DATA.map((s) => s.id);
    expect(ids).toContain('jalyukt-shivar');
    expect(ids).toContain('biogas');
    expect(ids).toContain('rural-employment');
  });

  it('renders FinanceSection in Marathi and switches to English', async () => {
    renderWithProviders(<FinanceSection />);

    expect(screen.getByText(/१५ वा वित्त आयोग \(बांधील निधी/)).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: /ग्रामपंचायत स्वनिधी \(घरपट्टी व पाणीपट्टी\)/ })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /PDF डाउनलोड/i })).toHaveLength(3);

    await act(async () => {
      useUiStore.getState().setLanguage('en');
      await i18n.changeLanguage('en');
    });

    expect(await screen.findByRole('cell', { name: /15th Finance Commission \(Tied/ })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: /Gram Panchayat Own Fund/ })).toBeInTheDocument();
  });

  it('renders static quarterly NoticeBoard with category tabs and filters notices', async () => {
    const user = userEvent.setup();
    renderWithProviders(<NoticeBoard />);

    expect(screen.getByText(/GP-NEJ\/GS\/2026\/04/)).toBeInTheDocument();
    expect(screen.getByText(/RDD-GR\/2026\/15FC/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /शासकीय निर्णय \(GR\)/i }));
    expect(screen.getByText(/RDD-GR\/2026\/15FC/)).toBeInTheDocument();
    expect(screen.queryByText(/GP-NEJ\/GS\/2026\/04/)).not.toBeInTheDocument();
  });

  it('renders ContactPage with public service directory while protecting citizen privacy', () => {
    renderWithProviders(<ContactPage />);

    expect(screen.getByText(/गावातील अत्यावश्यक व सार्वजनिक सेवा संपर्क/)).toBeInTheDocument();
    expect(screen.getByText('पोलीस पाटील')).toBeInTheDocument();
    expect(screen.getByText('तलाठी कार्यालय (महसूल)')).toBeInTheDocument();
    expect(screen.getByText('आशा सेविका (ASHA)')).toBeInTheDocument();
    expect(screen.getByText(/9096074799/)).toBeInTheDocument();
  });
});
