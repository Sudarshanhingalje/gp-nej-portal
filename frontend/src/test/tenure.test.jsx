import { describe, it, expect, beforeEach } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from '../i18n';
import { useUiStore } from '../stores/uiStore';
import { SARPANCH_TENURE } from '../data/tenureSarpanch';
import { UPASARPANCH_TENURE } from '../data/tenureUpasarpanch';
import { TenureSection } from '../features/officials/TenureSection';
import { Footer } from '../components/layout/Footer';

function renderWithProviders(ui) {
  return render(
    <I18nextProvider i18n={i18n}>
      <MemoryRouter>{ui}</MemoryRouter>
    </I18nextProvider>
  );
}

describe('Sarpanch & Upasarpanch Tenure + Cookie Notice', () => {
  beforeEach(async () => {
    useUiStore.getState().setLanguage('mr');
    await i18n.changeLanguage('mr');
  });

  it('renders all 20 Sarpanch and 28 Upasarpanch records in Marathi and English', async () => {
    const user = userEvent.setup();
    renderWithProviders(<TenureSection />);

    expect(SARPANCH_TENURE).toHaveLength(20);
    expect(UPASARPANCH_TENURE).toHaveLength(28);

    expect(screen.getByText(/मा\. श्री\. नेमगोंडा भाऊ पाटील/)).toBeInTheDocument();
    expect(screen.getByText(/पहिल्या महिला सरपंच/)).toBeInTheDocument();
    expect(screen.getByText(/मा\. सौ\. दिपाली सदाशिव गोंधळी/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /उपसरपंच कार्यकीर्द/i }));
    expect(screen.getByText(/मा\. श्री\. खोपाप्पा अर्जुन कांबळे/)).toBeInTheDocument();
    expect(screen.getByText(/मा\. श्री\. मनोज धोंडीराम कांबळे/)).toBeInTheDocument();

    await act(async () => {
      useUiStore.getState().setLanguage('en');
      await i18n.changeLanguage('en');
    });
    expect(await screen.findByText(/Shri\. Khopappa Arjun Kamble/)).toBeInTheDocument();
  });

  it('opens Cookies & Storage Notice modal from Footer', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Footer />);

    await user.click(screen.getByRole('button', { name: /कुकीज व स्टोरेज धोरण/i }));
    expect(await screen.findByRole('dialog')).toHaveTextContent(/थर्ड-पार्टी ट्रॅकिंग/i);
  });
});
