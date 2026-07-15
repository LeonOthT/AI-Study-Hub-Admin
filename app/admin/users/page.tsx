'use client';

import { useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { DataTable } from '@/components/DataTable';
import { adminApi } from '@/lib/adminApi';

interface User {
  _id: string;
  fullName: string;
  email: string;
  username: string;
  role: string;
  isActive: boolean;
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;

  storage: {
    usedBytes: number;
    totalBytes: number;
  };
}

const roleOptions = ['admin', 'user', 'editor'] as const;
const statusOptions = ['active', 'inactive', 'pending'] as const;

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const { register, handleSubmit, reset, setValue } = useForm<any>();


  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const res = await adminApi.users();

      setUsers(res.data.data);
    } catch (err) {
      console.error(err);
      toast.error('Cannot load users');
    }
  };


 const handleEdit = async (user: User) => {
  try {
    const res = await adminApi.user(user._id);

    console.log(res.data.data);

    alert(JSON.stringify(res.data.data, null, 2));

  } catch (err) {
    toast.error("Cannot load user");
  }
};

 const handleDelete = async (user: User) => {

  if (!confirm(`Delete ${user.fullName}?`))
    return;

  try {

    await adminApi.deleteUser(user._id);

    toast.success("Deleted");

    loadUsers();

  } catch {

    toast.error("Delete failed");

  }

};

  const toggleStatus = async (user: User) => {
    try {
      await adminApi.updateStatus(user._id, {
        isActive: !user.isActive,
      });

      toast.success("Status updated");

      loadUsers();
    } catch (err) {
      toast.error("Cannot update status");
    }
  };

  const changeRole = async (
    user: User,
    role: string
  ) => {
    try {
      await adminApi.updateRole(user._id, {
        role,
      });

      toast.success("Role updated");

      loadUsers();
    } catch {
      toast.error("Update failed");
    }
  };

  const updateStorage = async (
    user: User
  ) => {

    const value = prompt(
      "New Storage Quota (Bytes)",
      String(user.storage.totalBytes)
    );

    if (!value) return;

    try {

      await adminApi.updateStorageQuota(
        user._id,
        {
          storageQuota: Number(value),
        }
      );

      toast.success("Storage updated");

      loadUsers();

    } catch {

      toast.error("Cannot update storage");

    }

  };


  const closeModal = () => {
    setShowModal(false);
    setEditingUser(null);
    reset();
  };

  const columns = [
    {
      header: 'Name',
      accessor: 'fullName' as const,
      sortable: true,
    },

    {
      header: 'Email',
      accessor: 'email' as const,
      sortable: true,
    },

    {
      header: 'Role',
      accessor: 'role' as const,
      render: (role: string) => (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
          {role}
        </span>
      ),
    },

    {
      header: 'Status',
      accessor: 'isActive' as const,

      render: (active: boolean) => (
        <span
          className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${active
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
            }`}
        >
          {active ? 'Active' : 'Locked'}
        </span>
      ),
    },

    {
      header: 'Created',
      accessor: 'createdAt' as const,

      sortable: true,

      render: (date: string) =>
        new Date(date).toLocaleDateString(),
    },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Users</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Manage system users and permissions
          </p>
        </div>
        <button
          onClick={() => {
            toast("Backend chưa có Create User API")

          }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium"
        >
          <Plus size={20} />
          Add User
        </button>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={users}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />



    </div>
  );
}
