'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productService, menuService } from '@/services/productService';
import { mediaService } from '@/services/mediaService';
import { Plus, Pencil, Trash2, Search, ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import Image from 'next/image';
import Modal from '@/shared/components/ui/Modal';
import CustomSelect from '@/shared/components/ui/CustomSelect';
import ImagePicker from '@/shared/components/ui/ImagePicker';
import type { CreateProductBodyType } from '@/schemaValidations/product.schema';
import type { z } from 'zod';
import type { ProductSchema } from '@/schemaValidations/product.schema';

type Product = z.infer<typeof ProductSchema>;

const STATUS_STYLES: Record<string, string> = {
  Available: 'bg-emerald-100 text-emerald-700',
  Unavailable: 'bg-red-100 text-red-700',
  Draft: 'bg-charcoal/10 text-charcoal/60',
};

const emptyForm: CreateProductBodyType = {
  product_name: '',
  price: 0,
  description: '',
  image: '',
  size: '',
  menu_name: '',
  status: 'Available',
};

export default function AllProductsPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [modalMode, setModalMode] = useState<'create' | 'edit' | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState<CreateProductBodyType>(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: productService.getAll,
  });

  const { data: menus = [] } = useQuery({
    queryKey: ['menus'],
    queryFn: menuService.getAll,
  });

  const createMutation = useMutation({
    mutationFn: (body: CreateProductBodyType) => productService.create(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast.success('Product created!');
      closeModal();
    },
    onError: () => toast.error('Failed to create product.'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, body }: { id: string; body: Partial<CreateProductBodyType> }) =>
      productService.update(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast.success('Product updated!');
      closeModal();
    },
    onError: () => toast.error('Failed to update product.'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => productService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast.success('Product deleted.');
      setDeleteTarget(null);
    },
    onError: () => toast.error('Failed to delete product.'),
  });

  const openCreate = () => { setForm(emptyForm); setEditId(null); setImageFile(null); setModalMode('create'); };
  const openEdit = (p: Product) => {
    setForm({
      product_name: p.product_name,
      price: p.price,
      description: p.description ?? '',
      image: p.image ?? '',
      size: p.size ?? '',
      menu_name: p.menu_name ?? '',
      status: p.status,
    });
    setEditId(p._id);
    setImageFile(null);
    setModalMode('edit');
  };
  const closeModal = () => { setModalMode(null); setEditId(null); setImageFile(null); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let imageUrl = form.image;

    if (imageFile) {
      setIsUploading(true);
      try {
        const res = await mediaService.uploadImage(imageFile);
        imageUrl = res.data;
      } catch (error) {
        toast.error('Failed to upload image');
        setIsUploading(false);
        return;
      }
      setIsUploading(false);
    }

    const payload = { ...form, image: imageUrl };

    if (modalMode === 'create') createMutation.mutate(payload);
    else if (modalMode === 'edit' && editId) updateMutation.mutate({ id: editId, body: payload });
  };

  const filtered = products.filter((p) =>
    p.product_name.toLowerCase().includes(search.toLowerCase())
  );

  const isSaving = createMutation.isPending || updateMutation.isPending || isUploading;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="tech-label text-gold">Management</p>
            <h1 className="font-serif text-2xl md:text-3xl mt-1">Products</h1>
          </div>
          <button
            onClick={openCreate}
            className="hidden sm:flex items-center gap-2 bg-charcoal text-cream px-5 py-2.5 rounded-xl font-sans text-sm tracking-widest uppercase hover:bg-gold transition-colors"
          >
            <Plus className="w-4 h-4" />
            New
          </button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/30" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 pr-4 py-2.5 bg-white border border-charcoal/10 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 w-full sm:w-72"
          />
        </div>
      </div>

      {/* Mobile FAB */}
      <button
        onClick={openCreate}
        className="sm:hidden fixed bottom-6 right-6 z-40 w-14 h-14 bg-charcoal text-cream rounded-full shadow-lg flex items-center justify-center hover:bg-gold transition-colors"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-pulse">
          {[1, 2, 3, 4, 5, 6].map((i) => <div key={i} className="h-48 bg-white rounded-2xl border border-charcoal/5" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((product) => (
            <div key={product._id} className="bg-white rounded-2xl border border-charcoal/5 shadow-sm overflow-hidden group hover:shadow-md transition-shadow">
              <div className="relative h-40 overflow-hidden bg-cream flex items-center justify-center">
                {product.image ? (
                  <Image 
                    src={product.image} 
                    alt={product.product_name} 
                    fill 
                    unoptimized 
                    className="object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                ) : (
                  <ImageIcon className="w-8 h-8 text-charcoal/20" />
                )}
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(product)} className="p-2 bg-white rounded-lg shadow hover:bg-gold hover:text-white transition-colors">
                    <Pencil className="w-3 h-3" />
                  </button>
                  <button onClick={() => setDeleteTarget(product)} className="p-2 bg-white rounded-lg shadow hover:bg-red-500 hover:text-white transition-colors">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
                <span className={`absolute top-3 left-3 text-xs font-sans px-2 py-1 rounded-full ${STATUS_STYLES[product.status] ?? ''}`}>
                  {product.status}
                </span>
              </div>
              <div className="p-4 space-y-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-serif text-lg leading-tight">{product.product_name}</h3>
                  <span className="font-serif italic text-gold text-lg tracking-wider shrink-0">{product.price.toLocaleString()}₫</span>
                </div>
                <p className="text-xs font-sans text-charcoal/50 line-clamp-2">{product.description}</p>
                <span className="inline-block mt-2 bg-charcoal/5 text-charcoal/60 text-xs font-sans px-2 py-1 rounded-full">{product.menu_name}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      <Modal isOpen={modalMode !== null} onClose={closeModal} title={modalMode === 'create' ? 'New Product' : 'Edit Product'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="tech-label block">Product Name *</label>
            <input required value={form.product_name} onChange={(e) => setForm({ ...form, product_name: e.target.value })} className="w-full px-4 py-3 bg-white border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="tech-label block">Price (₫) *</label>
              <input required type="number" min={0} value={form.price || ''} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} className="w-full px-4 py-3 bg-white border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30" />
            </div>
            <div className="space-y-2">
              <label className="tech-label block">Status</label>
              <CustomSelect 
                value={form.status || 'Available'} 
                onChange={(val) => setForm({ ...form, status: val as CreateProductBodyType['status'] })}
                options={[
                  { value: 'Available', label: 'Available' },
                  { value: 'Unavailable', label: 'Unavailable' },
                  { value: 'Draft', label: 'Draft' }
                ]}
              />
            </div>
          </div>
          <div className="space-y-2 relative z-40">
            <label className="tech-label block">Category (Menu)</label>
            <CustomSelect 
                value={form.menu_name || ''} 
                onChange={(val) => setForm({ ...form, menu_name: val })}
                options={[
                  { value: '', label: '— None —' },
                  ...menus.map(m => ({ value: m.menu_name, label: m.menu_name }))
                ]}
              />
          </div>
          <div className="space-y-2">
            <label className="tech-label block">Product Image</label>
            <ImagePicker 
              initialImage={form.image || undefined}
              onImageChange={(file) => {
                setImageFile(file);
                // Clear the image url from form when a new file is picked
                if (file) setForm((prev) => ({ ...prev, image: '' }));
              }}
              aspectRatio={1} // Square ratio for pizzas
            />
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

      {/* Delete Confirm Modal */}
      <Modal isOpen={deleteTarget !== null} onClose={() => setDeleteTarget(null)} title="Delete Product">
        <div className="space-y-6">
          <p className="font-sans text-charcoal/70">
            Are you sure you want to delete <strong className="text-charcoal">{deleteTarget?.product_name}</strong>? This action cannot be undone.
          </p>
          <div className="flex justify-end gap-3">
            <button onClick={() => setDeleteTarget(null)} className="px-5 py-2.5 font-sans text-sm tracking-widest uppercase text-charcoal/60 hover:text-charcoal transition-colors">Cancel</button>
            <button
              onClick={() => deleteTarget && deleteMutation.mutate(deleteTarget._id)}
              disabled={deleteMutation.isPending}
              className="px-6 py-2.5 bg-red-500 text-white rounded-xl font-sans text-sm tracking-widest uppercase hover:bg-red-600 transition-colors disabled:opacity-60"
            >
              {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
