'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { voucherService } from '@/services/voucherService';
import { Plus, Pencil, Trash2, Tag } from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from '@/shared/components/ui/Modal';
import CustomSelect from '@/shared/components/ui/CustomSelect';
import type { CreateVoucherBodyType } from '@/schemaValidations/voucher.schema';
import type { z } from 'zod';
import type { VoucherSchema } from '@/schemaValidations/voucher.schema';

type Voucher = z.infer<typeof VoucherSchema>;

const emptyForm: CreateVoucherBodyType = {
  code: '',
  description: '',
  discount_type: 'Percentage',
  discount_value: 0,
  min_order_value: 0,
  max_discount: 0,
  start_date: new Date().toISOString().split('T')[0],
  end_date: new Date().toISOString().split('T')[0],
  usage_limit: 100,
  is_active: true,
};

export default function VouchersPage() {
  const queryClient = useQueryClient();
  const [modalMode, setModalMode] = useState<'create' | 'edit' | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Voucher | null>(null);
  const [form, setForm] = useState<CreateVoucherBodyType>(emptyForm);

  const { data: vouchers = [], isLoading } = useQuery({
    queryKey: ['vouchers'],
    queryFn: voucherService.getAll,
  });

  const createMutation = useMutation({
    mutationFn: (body: CreateVoucherBodyType) => voucherService.create(body),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['vouchers'] }); toast.success('Voucher created!'); closeModal(); },
    onError: () => toast.error('Failed to create voucher.'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, body }: { id: string; body: Partial<CreateVoucherBodyType> }) => voucherService.update(id, body),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['vouchers'] }); toast.success('Voucher updated!'); closeModal(); },
    onError: () => toast.error('Failed to update voucher.'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => voucherService.delete(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['vouchers'] }); toast.success('Voucher deleted.'); setDeleteTarget(null); },
    onError: () => toast.error('Failed to delete voucher.'),
  });

  const openCreate = () => { setForm(emptyForm); setEditId(null); setModalMode('create'); };
  const openEdit = (v: Voucher) => {
    setForm({
      code: v.code,
      description: v.description ?? '',
      discount_type: v.discount_type,
      discount_value: v.discount_value,
      min_order_value: v.min_order_value ?? 0,
      max_discount: v.max_discount ?? 0,
      start_date: v.start_date.split('T')[0],
      end_date: v.end_date.split('T')[0],
      usage_limit: v.usage_limit ?? 100,
      is_active: v.is_active,
    });
    setEditId(v._id);
    setModalMode('edit');
  };
  const closeModal = () => { setModalMode(null); setEditId(null); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalMode === 'create') createMutation.mutate(form);
    else if (modalMode === 'edit' && editId) updateMutation.mutate({ id: editId, body: form });
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="tech-label text-gold">Management</p>
          <h1 className="font-serif text-2xl md:text-3xl mt-1">Vouchers</h1>
        </div>
        <button onClick={openCreate} className="hidden sm:flex items-center gap-2 bg-charcoal text-cream px-5 py-2.5 rounded-xl font-sans text-sm tracking-widest uppercase hover:bg-gold transition-colors">
          <Plus className="w-4 h-4" /> New Voucher
        </button>
      </div>

      {/* Mobile FAB */}
      <button onClick={openCreate} className="sm:hidden fixed bottom-6 right-6 z-40 w-14 h-14 bg-charcoal text-cream rounded-full shadow-lg flex items-center justify-center hover:bg-gold transition-colors">
        <Plus className="w-6 h-6" />
      </button>

      {/* Voucher Cards */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-pulse">
          {[1, 2, 3].map((i) => <div key={i} className="h-40 bg-white rounded-2xl border border-charcoal/5" />)}
        </div>
      ) : vouchers.length === 0 ? (
        <div className="text-center py-20 space-y-4">
          <Tag className="w-12 h-12 mx-auto text-charcoal/20" />
          <p className="font-sans text-charcoal/40 text-sm tracking-widest uppercase">No vouchers yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {vouchers.map((v) => (
            <div key={v._id} className="bg-white rounded-2xl border border-charcoal/5 shadow-sm p-6 group hover:shadow-md transition-shadow relative overflow-hidden">
              {/* Decorative */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full -translate-y-8 translate-x-8" />

              <div className="flex justify-between items-start mb-4 relative z-10">
                <div>
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-sans font-medium uppercase tracking-wider ${v.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-charcoal/10 text-charcoal/50'}`}>
                    {v.is_active ? 'Active' : 'Inactive'}
                  </span>
                  <h3 className="font-serif text-xl mt-2">{v.code}</h3>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(v)} className="p-2 hover:bg-gold/10 hover:text-gold rounded-lg transition-colors">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => setDeleteTarget(v)} className="p-2 hover:bg-red-50 hover:text-red-500 rounded-lg transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-2 relative z-10">
                <div className="flex items-baseline gap-1">
                  <span className="font-serif italic text-gold text-2xl">
                    {v.discount_type === 'Percentage' ? `${v.discount_value}%` : `${v.discount_value.toLocaleString()}₫`}
                  </span>
                  <span className="text-xs font-sans text-charcoal/40 uppercase tracking-wider">off</span>
                </div>
                {v.description && <p className="text-xs font-sans text-charcoal/50 line-clamp-2">{v.description}</p>}
                <div className="flex items-center gap-3 text-[10px] font-sans text-charcoal/30 uppercase tracking-wider pt-1">
                  <span>{new Date(v.start_date).toLocaleDateString()}</span>
                  <span>→</span>
                  <span>{new Date(v.end_date).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      <Modal isOpen={modalMode !== null} onClose={closeModal} title={modalMode === 'create' ? 'New Voucher' : 'Edit Voucher'} maxWidth="max-w-xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="tech-label block">Code *</label>
              <input required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} className="w-full px-4 py-3 bg-white border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 uppercase" placeholder="PIZZA20" />
            </div>
            <div className="space-y-2">
              <label className="tech-label block">Discount Type *</label>
              <CustomSelect 
                value={form.discount_type} 
                onChange={(val) => setForm({ ...form, discount_type: val as 'Percentage' | 'FixedAmount' })}
                options={[
                  { value: 'Percentage', label: 'Percentage (%)' },
                  { value: 'FixedAmount', label: 'Fixed Amount (₫)' }
                ]}
                className="relative z-40"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="tech-label block">Value *</label>
              <input required type="number" min={0} value={form.discount_value || ''} onChange={(e) => setForm({ ...form, discount_value: Number(e.target.value) })} className="w-full px-4 py-3 bg-white border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30" />
            </div>
            <div className="space-y-2">
              <label className="tech-label block">Min Order</label>
              <input type="number" min={0} value={form.min_order_value || ''} onChange={(e) => setForm({ ...form, min_order_value: Number(e.target.value) })} className="w-full px-4 py-3 bg-white border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30" />
            </div>
            <div className="space-y-2">
              <label className="tech-label block">Max Discount</label>
              <input type="number" min={0} value={form.max_discount || ''} onChange={(e) => setForm({ ...form, max_discount: Number(e.target.value) })} className="w-full px-4 py-3 bg-white border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="tech-label block">Start Date *</label>
              <input required type="date" value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} className="w-full px-4 py-3 bg-white border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30" />
            </div>
            <div className="space-y-2">
              <label className="tech-label block">End Date *</label>
              <input required type="date" value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} className="w-full px-4 py-3 bg-white border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="tech-label block">Usage Limit</label>
              <input type="number" min={0} value={form.usage_limit || ''} onChange={(e) => setForm({ ...form, usage_limit: Number(e.target.value) })} className="w-full px-4 py-3 bg-white border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30" />
            </div>
            <div className="flex items-end pb-1">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={form.is_active ?? true} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} className="w-4 h-4 rounded border-charcoal/20 text-gold focus:ring-gold/30" />
                <span className="font-sans text-sm text-charcoal/70">Active</span>
              </label>
            </div>
          </div>
          <div className="space-y-2">
            <label className="tech-label block">Description</label>
            <textarea rows={2} value={form.description ?? ''} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-4 py-3 bg-white border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 resize-none" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={closeModal} className="px-5 py-2.5 font-sans text-sm tracking-widest uppercase text-charcoal/60 hover:text-charcoal transition-colors">Cancel</button>
            <button type="submit" disabled={isSaving} className="px-6 py-2.5 bg-charcoal text-cream rounded-xl font-sans text-sm tracking-widest uppercase hover:bg-gold transition-colors disabled:opacity-60">
              {isSaving ? 'Saving...' : modalMode === 'create' ? 'Create' : 'Update'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm */}
      <Modal isOpen={deleteTarget !== null} onClose={() => setDeleteTarget(null)} title="Delete Voucher">
        <div className="space-y-6">
          <p className="font-sans text-charcoal/70">
            Are you sure you want to delete voucher <strong className="text-charcoal">{deleteTarget?.code}</strong>?
          </p>
          <div className="flex justify-end gap-3">
            <button onClick={() => setDeleteTarget(null)} className="px-5 py-2.5 font-sans text-sm tracking-widest uppercase text-charcoal/60 hover:text-charcoal transition-colors">Cancel</button>
            <button onClick={() => deleteTarget && deleteMutation.mutate(deleteTarget._id)} disabled={deleteMutation.isPending} className="px-6 py-2.5 bg-red-500 text-white rounded-xl font-sans text-sm tracking-widest uppercase hover:bg-red-600 transition-colors disabled:opacity-60">
              {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
