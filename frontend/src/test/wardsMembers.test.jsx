import { describe, it, expect, beforeEach } from 'vitest';
import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { I18nextProvider } from 'react-i18next';
import i18n from '../i18n';
import { useUiStore } from '../stores/uiStore';
import { OFFICIALS_DATA, STAFF_DATA } from '../data/officials';
import StaffPage from '../pages/StaffPage';
import { WardMapSection } from '../features/officials/WardMapSection';
import { CommitteesSection } from '../features/officials/CommitteesSection';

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

describe('GP Nej Officials, Staff, Unified Map & Full English Conversion', () => {
  beforeEach(async () => {
    useUiStore.getState().setLanguage('mr');
    await i18n.changeLanguage('mr');
  });

  it('has updated Sarpanch, Upasarpanch, Gramsevak and Staff records', () => {
    expect(OFFICIALS_DATA.map((o) => o.name.mr)).toEqual([
      'मा. सौ. दिपाली सदाशिव गोंधळी',
      'मा. श्री. मनोज धोंडीराम कांबळे',
      'मा. श्रीम. एस. एस. शेळके',
    ]);

    expect(STAFF_DATA.map((s) => s.name.mr)).toEqual([
      'श्री. अमिर ईलाई शिकलगार',
      'सौ. अश्विनी गोपाळ सुतार',
      'श्री. बाळासाहेब दशरथ कांबळे',
      'श्री. जगन्नाथ ज्ञानू कुंभार',
      'श्री. मानसिंग सप्तसागरे',
    ]);
  });

  it('renders unified map, opens/switches pin popups, and translates to English', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <div>
        <div data-testid="outside-area">बाहेरचा भाग</div>
        <WardMapSection />
      </div>
    );

    expect(screen.getByAltText('नेज आणि शिवपुरी अखंड प्रभाग नकाशा')).toBeInTheDocument();
    expect(screen.getByText('ग्रामपंचायत कार्यालय, नेज')).toBeInTheDocument();

    const pin1 = screen.getByRole('button', { name: /प्रभाग १ - मा\. सौ\. विद्या संदीप चव्हाण/i });
    await user.click(pin1);
    expect(screen.getByRole('dialog', { name: /प्रभाग 1 सदस्य माहिती/i })).toBeInTheDocument();

    const pin2 = screen.getByRole('button', { name: /प्रभाग १ - मा\. श्री\. शुभम तुषार खोत/i });
    await user.click(pin2);
    expect(screen.getByRole('dialog', { name: /प्रभाग 1 सदस्य माहिती/i })).toHaveTextContent('मा. श्री. शुभम तुषार खोत');

    await user.click(screen.getByTestId('outside-area'));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await act(async () => {
      useUiStore.getState().setLanguage('en');
      await i18n.changeLanguage('en');
    });
    expect(await screen.findByText('Gram Panchayat Office, Nej')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Ward 1 - Smt\. Vidya Sandeep Chavan/i })).toBeInTheDocument();
  });

  it('translates StaffPage and CommitteesSection into English when language is en', async () => {
    const user = userEvent.setup();
    await act(async () => {
      useUiStore.getState().setLanguage('en');
      await i18n.changeLanguage('en');
    });

    renderWithProviders(
      <>
        <StaffPage />
        <CommitteesSection />
      </>
    );

    expect(
      await screen.findByRole('heading', { level: 2, name: 'Gram Panchayat Office Staff' })
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Water Supply Staff' })).toBeInTheDocument();
    expect(await screen.findByText('Shri. Amir Ilai Shikalgar')).toBeInTheDocument();
    expect(screen.getByText('Smt. Ashwini Gopal Sutar')).toBeInTheDocument();
    expect(screen.getByText('Shri. Mansing Saptasagare')).toBeInTheDocument();

    await user.click(screen.getAllByRole('button', { name: /Art & Cultural Committee/i })[0]);
    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText(/Shri\. Akash Babaso Shinge/)).toBeInTheDocument();
    expect(within(dialog).getByText(/Shri\. Asgar Ali Gajbar Darveshi/)).toBeInTheDocument();
  });
});
