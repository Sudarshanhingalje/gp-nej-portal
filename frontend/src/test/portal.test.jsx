import { describe, it, expect, beforeEach, vi } from 'vitest';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { I18nextProvider } from 'react-i18next';
import i18n from '../i18n';
import { useUiStore } from '../stores/uiStore';
import { Header } from '../components/layout/Header';
import { Navbar } from '../components/layout/Navbar';
import { PhotoSlider } from '../features/home/PhotoSlider';
import { NoticeBoard } from '../features/notices/NoticeBoard';
import { TaxQrSection } from '../features/services/TaxQrSection';
import { TrackApplication } from '../features/services/TrackApplication';
import { LoginForm } from '../features/admin/LoginForm';
import { AdminNoticeManager } from '../features/admin/AdminNoticeManager';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { PageLoader } from '../components/common/Loader';
import NotFoundPage from '../pages/NotFoundPage';
import ServerErrorPage from '../pages/ServerErrorPage';

function renderWithProviders(ui) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <I18nextProvider i18n={i18n}>
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>{ui}</MemoryRouter>
      </QueryClientProvider>
    </I18nextProvider>
  );
}

describe('Gram Panchayat Nej Portal', () => {
  beforeEach(async () => {
    window.localStorage.clear();
    useUiStore.getState().setLanguage('mr');
    await i18n.changeLanguage('mr');
  });

  it('autoplays hero photos without arrows or a slide counter', async () => {
    vi.useFakeTimers();
    try {
      renderWithProviders(<PhotoSlider />);
      expect(screen.getByRole('button', { name: /छायाचित्र 1/i })).toHaveAttribute('aria-current', 'true');
      expect(screen.queryByRole('button', { name: /मागील छायाचित्र/i })).not.toBeInTheDocument();
      expect(screen.queryByRole('button', { name: /पुढील छायाचित्र/i })).not.toBeInTheDocument();
      expect(screen.queryByText(/1\s*\/\s*4/)).not.toBeInTheDocument();
      act(() => { vi.advanceTimersByTime(6500); });
      expect(screen.getByRole('button', { name: /छायाचित्र 2/i })).toHaveAttribute('aria-current', 'true');
    } finally {
      vi.useRealTimers();
    }
  });
  it('defaults to Marathi, renders HD logos & address, and switches language', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <>
        <Header />
        <Navbar onOpenLogin={() => {}} />
      </>
    );

    const select = screen.getByRole('combobox');
    expect(select).toHaveValue('mr');
    expect(document.documentElement.lang).toBe('mr');
    expect(screen.getByText(/ग्रामपंचायत मौजे नेज-शिवपुरी/i)).toBeInTheDocument();
    expect(screen.getByText(/ता\. हातकणंगले, जिल्हा कोल्हापूर ४१६११०/)).toBeInTheDocument();
    expect(screen.getByAltText(/भारत राष्ट्रचिन्ह/i)).toBeInTheDocument();
    expect(screen.getByAltText(/ग्रामपंचायत नेज अधिकृत बोधचिन्ह/i)).toBeInTheDocument();
    expect(screen.getByAltText(/महाराष्ट्र शासन अधिकृत राजमुद्रा/i)).toBeInTheDocument();
    expect(screen.getByAltText(/कोल्हापूर जिल्हा परिषद/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /कर भरा/i })).toHaveAttribute('href', '/services/tax');

    await user.selectOptions(select, 'en');
    await waitFor(() => {
      expect(document.documentElement.lang).toBe('en');
      expect(screen.getByText(/Gram Panchayat Mauje Nej-Shivpuri/i)).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /Pay tax/i })).toHaveAttribute('href', '/services/tax');
    });

    expect(screen.queryByRole('option', { name: /हिंदी/i })).not.toBeInTheDocument();
  });

  it('operates navbar dropdown via keyboard navigation with amber highlight classes', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Navbar onOpenLogin={() => {}} />);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /गावाविषयी/i })).toBeInTheDocument();
    });

    const dropdownBtn = screen.getByRole('button', { name: /गावाविषयी/i });
    dropdownBtn.focus();
    await user.keyboard('{ArrowDown}');

    expect(dropdownBtn).toHaveAttribute('aria-expanded', 'true');
    const historyLink = await screen.findByRole('menuitem', { name: /इतिहास/i });
    expect(historyLink.className).toContain('hover:bg-[#F59E0B]');

    await user.keyboard('{Escape}');
    expect(dropdownBtn).toHaveAttribute('aria-expanded', 'false');
    expect(dropdownBtn).toHaveFocus();
  });

  it('renders static NoticeBoard heading cleanly', async () => {
    renderWithProviders(<NoticeBoard />);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /सूचना फलक/i })).toBeInTheDocument();
      expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
    });
  });

  it('renders Tax QR instructions and tracks demo application status', async () => {
    renderWithProviders(
      <>
        <TaxQrSection />
        <TrackApplication />
      </>
    );

    await waitFor(() => {
      expect(screen.getAllByText(/घरपट्टी भरण्यासाठी QR कोड स्कॅन करा/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/पाणीपट्टी भरण्यासाठी QR कोड स्कॅन करा/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/पेमेंट केल्यानंतर अधिकृत पावतीसाठी ग्रामपंचायत कार्यालयाशी संपर्क साधा/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getByText('NEJ-APP-101')).toBeInTheDocument();
    });
  });

  it('validates admin login form and publishes new notice immediately from AdminNoticeManager', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <>
        <LoginForm />
        <AdminNoticeManager />
      </>
    );

    await user.click(screen.getByRole('button', { name: /डेमो लॉगिन/i }));
    await waitFor(() => {
      expect(screen.getAllByRole('alert').length).toBeGreaterThanOrEqual(2);
    });

    const titleInput = screen.getByLabelText(/सूचनेचा विषय/i);
    await user.type(titleInput, 'तात्काळ पाणीपुरवठा दुरुस्ती सूचना');
    await user.click(screen.getByRole('button', { name: /सूचना प्रकाशित करा/i }));

    await waitFor(() => {
      expect(screen.getByText(/तात्काळ पाणीपुरवठा दुरुस्ती सूचना/)).toBeInTheDocument();
    });
  });

  it('renders PageLoader, 404, 500, and ErrorBoundary maintenance fallback', async () => {
    function BrokenSection() {
      throw new Error('Test crash');
    }

    const originalError = console.error;
    console.error = () => {};

    renderWithProviders(
      <>
        <PageLoader />
        <NotFoundPage />
        <ServerErrorPage />
        <ErrorBoundary>
          <BrokenSection />
        </ErrorBoundary>
      </>
    );

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/माहिती लोड होत आहे/i);
      expect(screen.getByText(/४०४/)).toBeInTheDocument();
      expect(screen.getByText(/५००/)).toBeInTheDocument();
      expect(screen.getByRole('alert')).toHaveTextContent(/ही सेवा तात्पुरती देखभालीखाली आहे/i);
    });

    console.error = originalError;
  });
});
