import { describe, expect, it, vi, beforeAll } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NejUdyamPage from '../pages/NejUdyamPage';
import { marketEntries } from '../features/udyam/marketData';
import { productsFor } from '../features/udyam/marketProducts';

vi.mock('../features/udyam/useUdyam', () => ({ useUdyam: () => ({ lang:'mr' }) }));
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', ''); };
  Element.prototype.scrollIntoView = vi.fn();
});
const mount = () => render(<MemoryRouter><NejUdyamPage/></MemoryRouter>);
describe('Nej Udyam reference layout', () => {
  it('renders all reference sections and sample cards', () => {
    mount();
    expect(screen.getByRole('heading',{name:/आपल्या गावातील व्यवसाय/})).toBeInTheDocument();
    expect(screen.getByText('व्यवसायाच्या कॅटेगरी')).toBeInTheDocument();
    expect(screen.getByText('नवीन उत्पादने')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'स्थानिक सेवा' })).toBeInTheDocument();
    expect(marketEntries).toHaveLength(6);
  });
  it('opens a card and switches its photos', () => {
    mount();
    fireEvent.click(screen.getAllByRole('button',{name:'तपशील पहा'})[0]);
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText('200 ग्रॅम', {exact:false})).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole('button',{name:'मसाला मिश्रण – दुसरा नमुना'}));
    expect(within(dialog).getByRole('heading',{name:'मसाला मिश्रण – दुसरा नमुना'})).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole('button',{name:'बंद करा'}));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
  it('supports variable product counts and caps the gallery at five', () => {
    const entry = marketEntries[0];
    const products = Array.from({length:6}, (_, i) => ({id:String(i)}));
    expect(productsFor(marketEntries[1])).toHaveLength(1);
    expect(productsFor(entry)).toHaveLength(2);
    expect(productsFor({...entry, products:products.slice(0,3)})).toHaveLength(3);
    expect(productsFor({...entry, products})).toHaveLength(5);
  });
  it('opens sharing choices for the current listing', () => {
    mount();
    fireEvent.click(screen.getAllByRole('button',{name:'तपशील पहा'})[0]);
    const dialog = screen.getByRole('dialog');
    fireEvent.click(within(dialog).getByRole('button',{name:'शेअर'}));
    expect(within(dialog).getByRole('link',{name:/WhatsApp वर शेअर/})).toHaveAttribute('href', expect.stringContaining('product%2Fd1-1'));
    expect(within(dialog).getByRole('button',{name:/Instagram वर शेअर/})).toBeInTheDocument();
  });
  it('filters the directory by category and search', () => {
    mount();
    fireEvent.click(screen.getAllByRole('button',{name:/शेती, बांधकाम व तांत्रिक सेवा/})[0]);
    expect(screen.getAllByRole('button',{name:/शेती, बांधकाम व तांत्रिक सेवा/})[0]).toHaveClass('active');
    fireEvent.change(screen.getAllByRole('textbox')[1], {target:{value:'electrician'}});
    expect(screen.getAllByRole('heading',{name:'इलेक्ट्रिशियन सेवा – नमुना'}).length).toBeGreaterThan(0);
  });
});
