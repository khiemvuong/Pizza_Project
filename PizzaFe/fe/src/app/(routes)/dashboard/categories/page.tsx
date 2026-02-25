'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { menuService } from '@/services/productService';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from '@/shared/components/ui/Modal';
import type { CreateMenuBodyType } from '@/schemaValidations/menu.schema';
import type { z } from 'zod';
import type { MenuSchema } from '@/schemaValidations/menu.schema';

type Menu = z.infer<typeof MenuSchema>;

const emptyForm: CreateMenuBodyType = { menu_name: '', description: '' };

export default function CategoriesPage() {
  const queryClient = useQueryClient();
  const [modalMode, setModalMode] = useState<'create' | 'edit' | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Menu | null>(null);
  const [form, setForm] = useState<CreateMenuBodyType>(emptyForm);

  const { data: categories = [], isLoading } = useQuery({
    queryKey: ['menus'],
    queryFn: menuService.getAll,
  });

  const createMutation = useMutation({
    mutationFn: (body: CreateMenuBodyType) => menuService.create(body),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['menus'] }); toast.success('Category created!'); closeModal(); },
    onError: () => toast.error('Failed to create category.'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, body }: { id: string; body: Partial<CreateMenuBodyType> }) => menuService.update(id, body),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['menus'] }); toast.success('Category updated!'); closeModal(); },
    onError: () => toast.error('Failed to update category.'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => menuService.delete(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['menus'] }); toast.success('Category deleted.'); setDeleteTarget(null); },
    onError: () => toast.error('Failed to delete category.'),
  });

  const openCreate = () => { setForm(emptyForm); setEditId(null); setModalMode('create'); };
  const openEdit = (m: Menu) => { setForm({ menu_name: m.menu_name, description: m.description ?? '' }); setEditId(m._id); setModalMode('edit'); };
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
          <h1 className="font-serif text-2xl md:text-3xl mt-1">Categories</h1>
        </div>
        <button onClick={openCreate} className="hidden sm:flex items-center gap-2 bg-charcoal text-cream px-5 py-2.5 rounded-xl font-sans text-sm tracking-widest uppercase hover:bg-gold transition-colors">
          <Plus className="w-4 h-4" /> New Category
        </button>
      </div>

      {/* Mobile FAB */}
      <button onClick={openCreate} className="sm:hidden fixed bottom-6 right-6 z-40 w-14 h-14 bg-charcoal text-cream rounded-full shadow-lg flex items-center justify-center hover:bg-gold transition-colors">
        <Plus className="w-6 h-6" />
      </button>

      <div className="bg-white rounded-2xl border border-charcoal/5 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-6 space-y-4 animate-pulse">
            {[1, 2, 3].map((i) => <div key={i} className="h-14 bg-charcoal/5 rounded-xl" />)}
          </div>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="bg-charcoal/5 text-xs uppercase tracking-widest text-charcoal/50 border-b border-charcoal/5">
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium">Description</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm font-sans divide-y divide-charcoal/5">
              {categories.map((cat) => (
                <tr key={cat._id} className="hover:bg-charcoal/2 transition-colors">
                  <td className="p-4 font-serif text-lg">{cat.menu_name}</td>
                  <td className="p-4 text-charcoal/50 text-sm">{cat.description ?? '—'}</td>
                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEdit(cat)} className="p-2 hover:bg-gold/10 hover:text-gold rounded-lg transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => setDeleteTarget(cat)} className="p-2 hover:bg-red-50 hover:text-red-500 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Create / Edit Modal */}
      <Modal isOpen={modalMode !== null} onClose={closeModal} title={modalMode === 'create' ? 'New Category' : 'Edit Category'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="tech-label block">Category Name *</label>
            <input required value={form.menu_name} onChange={(e) => setForm({ ...form, menu_name: e.target.value })} className="w-full px-4 py-3 bg-white border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30" />
          </div>
          <div className="space-y-2">
            <label className="tech-label block">Description</label>
            <textarea rows={3} value={form.description ?? ''} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-4 py-3 bg-white border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 resize-none" />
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
      <Modal isOpen={deleteTarget !== null} onClose={() => setDeleteTarget(null)} title="Delete Category">
        <div className="space-y-6">
          <p className="font-sans text-charcoal/70">
            Are you sure you want to delete <strong className="text-charcoal">{deleteTarget?.menu_name}</strong>? This will affect all products under this category.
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
