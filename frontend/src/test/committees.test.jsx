import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from '../i18n';
import { useUiStore } from '../stores/uiStore';
import { CommitteesSection } from '../features/officials/CommitteesSection';
import { COMMITTEES_DATA } from '../data/committees';

function renderCommittees() {
  return render(
    <I18nextProvider i18n={i18n}>
      <MemoryRouter>
        <CommitteesSection />
      </MemoryRouter>
    </I18nextProvider>
  );
}

describe('Gram Panchayat 11 Committees Tree Infographic', () => {
  beforeEach(async () => {
    useUiStore.getState().setLanguage('mr');
    await i18n.changeLanguage('mr');
  });

  it('renders all 11 committees on the tree and opens details dialog on click', async () => {
    const user = userEvent.setup();
    renderCommittees();
    expect(COMMITTEES_DATA).toHaveLength(11);

    expect(screen.getAllByText(/कला-सांस्कृतिक समिती/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/दिवाबत्ती समिती/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/महिला व बालकल्याण समिती/).length).toBeGreaterThanOrEqual(1);

    await user.click(screen.getAllByRole('button', { name: /कला-सांस्कृतिक समिती/i })[0]);

    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText(/श्री\. आकाश बाबासो शिंगे/)).toBeInTheDocument();
    expect(within(dialog).getByText(/9960202943/)).toBeInTheDocument();
    expect(within(dialog).getByText(/श्री\. असगर अली गजबर दरवेशी/)).toBeInTheDocument();
    expect(within(dialog).getByText(/सौ\. सुलभा सुदर्शन पाटील/)).toBeInTheDocument();
  });
});
