'use client';

import { useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { DataTable } from '@/components/DataTable';
import { adminApi } from '@/lib/adminApi';

interface Document {
  _id: string;

  title: string;
  description: string;

  fileName: string;
  fileExtension: string;
  fileSizeBytes: number;
  mimeType: string;

  isPublic: boolean;

  uploadedBy: {
    _id: string;
    fullName: string;
    email: string;
    username: string;
  };

  category: {
    _id: string;
    name: string;
    slug: string;
  } | null;

  extractionStatus: string;
  aiStatus: string;
  status: string;

  flagCount: number;
  flagReason: string;
  flagCategory: string;

  createdAt: string;
  updatedAt: string;
}

const docStatusOptions = ['draft', 'published', 'archived'] as const;

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingDoc, setEditingDoc] = useState<Document | null>(null);
  const { register, handleSubmit, reset } = useForm<any>();

  useEffect(() => {
    loadDocuments();
    loadCategories();
  }, []);

  const loadDocuments = async () => {
  try {

    const res = await adminApi.documents();

    setDocuments(res.data.data);

  } catch (err) {

    console.log(err);

    toast.error("Cannot load documents");

  }
};

  const loadCategories = async () => {
    try {
      const res = await adminApi.categories();

      setCategories(res.data.data);

    } catch (err) {
      console.error(err);
    }
  };

  const onSubmit = (data: Omit<Document, 'id'>) => {
    if (editingDoc) {
      const updated = { ...editingDoc, ...data };
      setDocuments(documents.map((d) => (d.id === editingDoc.id ? updated : d)));
      toast.success('Document updated successfully');
    } else {
      const newDoc = documentAPI.create(data);
      setDocuments([...documents, newDoc]);
      toast.success('Document created successfully');
    }
    closeModal();
  };

  const handleEdit = async (doc: Document) => {

    try {

        await adminApi.flagDocument(doc._id,{

            reason:"Flagged by admin",

            category:"copyright"

        });

        toast.success("Flag success");

        loadDocuments();

    } catch {

        toast.error("Flag failed");

    }

};

  const handleDelete = async (doc: Document) => {

    if (!confirm("Delete this document?"))
        return;

    try {

        await adminApi.deleteDocument(doc._id, {

            reason: "Deleted by admin",

            notifyUser: true,

        });

        toast.success("Deleted");

        loadDocuments();

    } catch {

        toast.error("Delete failed");

    }

};

  const closeModal = () => {
    setShowModal(false);
    setEditingDoc(null);
    reset();
  };

  const columns = [
  {
    header: "Title",
    accessor: "title" as const,
    sortable: true,
  },

  {
    header: "File",
    accessor: "fileName" as const,
  },

  {
    header: "Uploader",

    accessor: "uploadedBy" as const,

    render: (user: any) => user.fullName,
  },

  {
    header: "Category",

    accessor: "category" as const,

    render: (cat: any) => cat?.name ?? "-",
  },

  {
    header: "Size",

    accessor: "fileSizeBytes" as const,

    render: (size: number) =>
      (size / 1024).toFixed(1) + " KB",
  },

  {
    header: "Status",

    accessor: "status" as const,

    render: (status: string) => (
      <span>{status}</span>
    ),
  },

  {
    header: "Flag",

    accessor: "flagCount" as const,

    render: (count: number) =>
      count > 0 ? "🚩 " + count : "-",
  },

  {
    header: "Created",

    accessor: "createdAt" as const,

    render: (d: string) =>
      new Date(d).toLocaleDateString(),
  },
];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Documents</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Manage documents and files
          </p>
        </div>
        {/* <button
          onClick={() => {
            toast("Create Document API chưa có");
          }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium"
        >
          <Plus size={20} />
          Add Document
        </button> */}
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={documents}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Modal
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-900 rounded-lg max-w-md w-full p-6 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {editingDoc ? 'Edit Document' : 'Add New Document'}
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
                  placeholder="Document name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Category
                </label>
                <select
                  {...register('category')}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Size (KB)
                </label>
                <input
                  type="number"
                  {...register('size')}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="1024"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Uploaded By
                </label>
                <input
                  type="text"
                  {...register('uploadedBy')}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="User name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Status
                </label>
                <select
                  {...register('status')}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {docStatusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium"
                >
                  {editingDoc ? 'Update' : 'Create'}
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
      )} */}
    </div>
  );
}
