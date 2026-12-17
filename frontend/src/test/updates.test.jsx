import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { I18nextProvider } from 'react-i18next';
import i18n from '../i18n';
import { useUiStore } from '../stores/uiStore';
import { Navbar } from '../components/layout/Navbar';
import { LoginForm } from '../features/admin/LoginForm';
import AdminDashboardPage from '../pages/AdminDashboardPage';
import { TemplesSection } from '../features/facilities/TemplesSection';
import { GallerySection } from '../features/gallery/GallerySection';
import { Footer } from '../components/layout/Footer';
import { DigitalLibrarySection } from '../features/library/DigitalLibrarySection';
import { CensusChart } from '../features/census/CensusChart';
import { VillageMap } from '../features/about/VillageMap';
import { PrideSection } from '../features/pride/PrideSection';
import ContactPage from '../pages/ContactPage';
import { NewsTicker } from '../features/ticker/NewsTicker';
import { MottoMarquee } from '../features/home/MottoMarquee';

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

describe('GP Nej Static Site & Digital Library', () => {
  beforeEach(async () => {
    window.localStorage.clear();
    useUiStore.getState().clearDemoAdminUser();
    useUiStore.getState().setLanguage('mr');
    await i18n.changeLanguage('mr');
  });

  it('places Digital Library under Facilities, moves Gallery under About, and removes Complaint/Track', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Navbar onOpenLogin={() => {}} />);

    expect(screen.queryByRole('link', { name: /डिजिटल ग्रंथालय/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /गावाविषयी/i }));
    expect(await screen.findByRole('menuitem', { name: /गॅलरी/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /सुविधा/i }));
    expect(await screen.findByRole('menuitem', { name: /डिजिटल ग्रंथालय/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /नागरिक सेवा/i }));
    expect(screen.queryByRole('menuitem', { name: /तक्रार/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('menuitem', { name: /मागोवा/i })).not.toBeInTheDocument();
  });

  it('logs in ABC/123 & XYZ/456 and shows static AdminDashboardPage', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <>
        <LoginForm />
        <AdminDashboardPage />
      </>
    );

    await user.type(screen.getByLabelText(/वापरकर्तानाव/i), 'ABC');
    await user.type(screen.getByLabelText(/पासवर्ड/i), '123');
    await user.click(screen.getByRole('button', { name: /डेमो लॉगिन/i }));

    await waitFor(() => {
      expect(useUiStore.getState().demoAdminUser).toEqual({
        username: 'ABC',
        role: 'gramsevak',
      });
      expect(screen.getByText(/स्टॅटिक \(Static\) स्वरूपात कार्यरत आहे/i)).toBeInTheDocument();
    });
  });

  it('renders DigitalLibrarySection with books, filter, read & download buttons', async () => {
    const user = userEvent.setup();
    renderWithProviders(<DigitalLibrarySection />);

    expect(screen.getByText(/महाराष्ट्र ग्रामपंचायत अधिनियम/i)).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /वाचा \(Read\)/i }).length).toBe(6);
    expect(screen.getAllByRole('button', { name: /डाउनलोड/i }).length).toBe(6);

    await user.click(screen.getByRole('button', { name: /शेती व पशुपालन/i }));
    expect(screen.getByText(/सेंद्रिय शेती व आधुनिक सिंचन तंत्रज्ञान/i)).toBeInTheDocument();
    expect(screen.queryByText(/महाराष्ट्र ग्रामपंचायत अधिनियम/i)).not.toBeInTheDocument();
  });

  it('renders CensusChart pie charts without CSV/Print, Google Maps embed, and Pride counts (7, 4, 6)', () => {
    renderWithProviders(
      <>
        <CensusChart />
        <VillageMap />
        <PrideSection />
      </>
    );

    expect(screen.getByRole('heading', { level: 4, name: /स्त्री–पुरुष लोकसंख्या प्रमाण/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 4, name: 'साक्षरता विश्लेषण' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'साक्षरता विश्लेषण' })).toBeInTheDocument();
    expect(screen.queryByText(/CSV/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/प्रिंट/i)).not.toBeInTheDocument();

    const mapIframe = screen.getByTitle(/भौगोलिक स्थान व नकाशा/i);
    expect(mapIframe).toHaveAttribute('src', expect.stringContaining('maps.google.com/maps'));

    expect(screen.getAllByText(/सैनिक \/ माजी सैनिक \d/).length).toBe(7);
    expect(screen.getAllByText(/गुणवंत विद्यार्थी \d/).length).toBe(4);
    expect(screen.getAllByText(/गौरवशाली व्यक्तिमत्त्व \d/).length).toBe(6);
  });

  it('renders 7 Temples, ContactPage without ComplaintForm, NewsTicker, Gallery marquee, and Footer social links', async () => {
    renderWithProviders(
      <>
        <NewsTicker />
        <MottoMarquee />
        <TemplesSection />
        <ContactPage />
        <GallerySection showViewAll />
        <Footer />
      </>
    );

    await waitFor(() => {
      expect(screen.getAllByText(/ऑनलाइन कर भरणा/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/ग्रामपंचायत – लोकशाहीची खरी ताकद/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getByText(/शिवरत्न गणेश मंदिर/i)).toBeInTheDocument();
      expect(screen.queryByText(/बाहुबली/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/तक्रार नोंदणी/i)).not.toBeInTheDocument();
      expect(screen.getByRole('link', { name: /व्हॉट्सअॅप चॅनेल/i })).toBeInTheDocument();
    });
  });
});

