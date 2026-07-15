'use client';

import { useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { DataTable } from '@/components/DataTable';
import { categoryAPI } from '@/lib/api';
import type { Category } from '@/lib/mockData';

const colors = [
  '#3b82f6',
  '#ef4444',
  '#10b981',
  '#f59e0b',
  '#8b5cf6',
  '#ec4899',
  '#06b6d4',
  '#f97316',
];

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingCat, setEditingCat] = useState<Category | null>(null);
  const { register, handleSubmit, reset, setValue } = useForm<
    Omit<Category, 'id'>
  >();

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = () => {
    const data = categoryAPI.getAll();
    setCategories(data);
  };

  const onSubmit = (data: Omit<Category, 'id'>) => {
    if (editingCat) {
      const updated = { ...editingCat, ...data };
      setCategories(categories.map((c) => (c.id === editingCat.id ? updated : c)));
      toast.success('Category updated successfully');
    } else {
      const newCat = categoryAPI.create(data);
      setCategories([...categories, newCat]);
      toast.success('Category created successfully');
    }
    closeModal();
  };

  const handleEdit = (cat: Category) => {
    setEditingCat(cat);
    Object.keys(cat).forEach((key) => {
      if (key !== 'id') {
        setValue(key as keyof Omit<Category, 'id'>, cat[key as keyof Category]);
      }
    });
    setShowModal(true);
  };

  const handleDelete = (cat: Category) => {
    if (confirm(`Are you sure you want to delete "${cat.name}"?`)) {
      categoryAPI.delete(cat.id);
      setCategories(categories.filter((c) => c.id !== cat.id));
      toast.success('Category deleted successfully');
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingCat(null);
    reset();
  };

  const columns = [
    {
      header: 'Name',
      accessor: 'name' as const,
      sortable: true,
    },
    {
      header: 'Description',
      accessor: 'description' as const,
    },
    {
      header: 'Documents',
      accessor: 'docCount' as const,
      render: (count: number) => (
        <span className="font-medium text-slate-900 dark:text-white">
          {count}
        </span>
      ),
    },
    {
      header: 'Color',
      accessor: 'color' as const,
      render: (color: string) => (
        <div
          className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-600"
          style={{ backgroundColor: color }}
          title={color}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Categories
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Organize documents into categories
          </p>
        </div>
        <button
          onClick={() => {
            setEditingCat(null);
            reset();
            setShowModal(true);
          }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium"
        >
          <Plus size={20} />
          Add Category
        </button>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={categories}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-900 rounded-lg max-w-md w-full p-6 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {editingCat ? 'Edit Category' : 'Add New Category'}
              </h2>
              <button
                onClick={closeModal}
                className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  {...register('name', { required: 'Name is required' })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Category name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Description
                </label>
                <textarea
                  {...register('description')}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Category description"
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Color
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setValue('color', color)}
                      className="w-full h-10 rounded-lg border-2 transition-transform hover:scale-110"
                      style={{
                        backgroundColor: color,
                        borderColor:
                          editingCat?.color === color || colors[0] === color
                            ? '#000'
                            : color,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium"
                >
                  {editingCat ? 'Update' : 'Create'}
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-900 dark:text-white px-4 py-2 rounded-lg transition-colors font-medium"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
