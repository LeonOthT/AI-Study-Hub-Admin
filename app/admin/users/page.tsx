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
    plan: string;
    usedBytes: number;
    totalBytes: number;
    maxFileSizeBytes: number;
    maxFilesCount: number;
    aiQueriesUsed: number;
    aiQueriesLimit: number;
    quotaResetDate: string;
    updatedAt: string;
  };
}

const roleOptions = ['admin', 'user', 'editor'] as const;
const statusOptions = ['active', 'inactive', 'pending'] as const;

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [detail, setDetail] = useState<User | null>(null);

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


  const handleEdit = async (user: any) => {
    try {
      const res = await adminApi.userDetail(user._id);

      setDetail(res.data.data);

      setEditingUser(res.data.data);

      setShowModal(true);

    } catch (err) {

      toast.error("Cannot load user");

    }
  };

  const handleDelete = async (user: any) => {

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

  const updateStorage = async () => {
    if (!editingUser) return;

    const value = prompt(
      "New Total Storage (Bytes)",
      String(editingUser.storage.totalBytes)
    );

    if (!value) return;

    try {
      await adminApi.updateUserStorage(editingUser._id, {
        plan: editingUser.storage.plan,
        totalBytes: Number(value),
        maxFileSizeBytes: editingUser.storage.maxFileSizeBytes,
        aiQueriesLimit: editingUser.storage.aiQueriesLimit,
      });

      await loadUsers();

      const res = await adminApi.userDetail(editingUser._id);

      setEditingUser(res.data.data);

      toast.success("Storage updated");
    } catch (err: any) {
      console.log(err.response?.data);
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
        {/* <button
          onClick={() => {
            toast("Backend chưa có Create User API")

          }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium"
        >
          <Plus size={20} />
          Add User
        </button> */}
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={users}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      {showModal && editingUser && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-slate-900 rounded-lg w-[550px] p-6">

            <h2 className="text-xl font-bold mb-4">
              User Detail
            </h2>

            <div className="space-y-3 text-sm">

              <p><b>Name:</b> {editingUser.fullName}</p>

              <p><b>Email:</b> {editingUser.email}</p>

              <p><b>Username:</b> {editingUser.username}</p>

              <p><b>Role:</b> {editingUser.role}</p>

              <p>
                <b>Status:</b>{" "}
                {editingUser.isActive ? "Active" : "Locked"}
              </p>

              <p>
                <b>Storage:</b>{" "}
                {(editingUser.storage.usedBytes / 1024 / 1024).toFixed(2)} MB /
                {(editingUser.storage.totalBytes / 1024 / 1024).toFixed(2)} MB
              </p>

            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">

              <button
                onClick={() => toggleStatus(editingUser)}
                className="bg-yellow-500 text-white rounded py-2"
              >
                {editingUser.isActive ? "Lock User" : "Unlock User"}
              </button>

              <button
                onClick={() =>
                  changeRole(
                    editingUser,
                    editingUser.role === "admin"
                      ? "user"
                      : "admin"
                  )
                }
                className="bg-blue-600 text-white rounded py-2"
              >
                Change Role
              </button>

              <button
                onClick={updateStorage}
                className="bg-green-600 text-white rounded py-2"
              >
                Update Storage
              </button>
              <button
                onClick={closeModal}
                className="bg-gray-500 text-white rounded py-2"
              >
                Close
              </button>

            </div>

          </div>
        </div>
      )}



    </div>
  );
}
