'use client';

import { useEffect, useState } from 'react';
import { Trash2, CheckCircle } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { adminApi } from '@/lib/adminApi';
import { useForm } from "react-hook-form";

const notificationTypes = [
  "share_received",
  "ai_ready",
  "ai_failed",
  "extract_ready",
  "extract_failed",
  "storage_warning",
  "solution_updated",
  "recycle_auto_delete",
  "system",
];

const priorities = [
  "low",
  "normal",
  "high",
];

interface Notification {
  _id: string;
  sourceEventId: string;
  title: string;
  body: string;
  type: string;
  priority: string;
  recipientCount: number;
  readCount: number;
  sentAt: string;
  senderId: string;
}




export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showModal, setShowModal] = useState(false);
  const {
  register,
  handleSubmit,
  reset,
  watch,
} = useForm({
  defaultValues: {
    title: "",
    body: "",
    type: "system",
    priority: "normal",
  },
});
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const res = await adminApi.notifications();
      setNotifications(res.data.data);
    } catch (err) {
      console.error(err);
      toast.error("Cannot load notifications");
    }
  };

 const onSubmit = async (data: any) => {
  console.log(data);

  try {
    await adminApi.sendNotification({
      ...data,
      target: "all",
      sendEmail: false,
    });
      toast.success("Notification sent");

      loadNotifications();

      reset();

      setShowModal(false);

    } catch (err) {
      console.error(err);
      toast.error("Cannot send notification");
    }
  };



  const filteredNotifications = notifications;

  const getNotificationColor = (type: string) => {
    const colors = {
      info: { bg: 'bg-blue-50 dark:bg-blue-900/20', icon: 'text-blue-600 dark:text-blue-400', border: 'border-blue-200 dark:border-blue-700' },
      success: {
        bg: 'bg-green-50 dark:bg-green-900/20',
        icon: 'text-green-600 dark:text-green-400',
        border: 'border-green-200 dark:border-green-700',
      },
      warning: {
        bg: 'bg-yellow-50 dark:bg-yellow-900/20',
        icon: 'text-yellow-600 dark:text-yellow-400',
        border: 'border-yellow-200 dark:border-yellow-700',
      },
      error: {
        bg: 'bg-red-50 dark:bg-red-900/20',
        icon: 'text-red-600 dark:text-red-400',
        border: 'border-red-200 dark:border-red-700',
      },
    };
    return colors[type as keyof typeof colors] || colors.info;
  };

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            Notifications
          </h1>

          <p className="text-slate-500 mt-1">
            System notifications
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Send Notification
        </button>

      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-slate-200 dark:border-slate-700">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${filter === 'all'
            ? 'border-blue-600 text-blue-600 dark:text-blue-400'
            : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-300'
            }`}
        >
          All ({notifications.length})
        </button>
        <button
          onClick={() => setFilter('unread')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${filter === 'unread'
            ? 'border-blue-600 text-blue-600 dark:text-blue-400'
            : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-300'
            }`}
        >
          Unread (0)
        </button>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-600 dark:text-slate-400">
              {filter === 'unread' ? 'No unread notifications' : 'No notifications'}
            </p>
          </div>
        ) : (
          filteredNotifications.map((notification) => {
            const colors = getNotificationColor(notification.type);
            return (
              <div
                key={notification._id || notification.sourceEventId}
                className={`${colors.bg} border ${colors.border} rounded-lg p-4 flex items-start justify-between hover:shadow-sm transition-shadow ${!notification.read ? 'ring-1 ring-blue-300 dark:ring-blue-600' : ''
                  }`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      {notification.title}
                    </h3>


                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    {notification.body}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                    {new Date(notification.sentAt).toLocaleString()}
                  </p>
                </div>
                <div className="text-right text-xs text-slate-500 space-y-1">
                  <p>Priority: {notification.priority}</p>
                  <p>Recipients: {notification.recipientCount}</p>
                  <p>Read: {notification.readCount}</p>
                </div>
              </div>
            );
          })
        )}
      </div>
      {
        showModal && (

          <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div className="bg-white rounded-lg w-[500px] p-6">

              <h2 className="text-xl font-bold mb-4">
                Send Notification
              </h2>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-4"
              >

                <input

                  placeholder="Title"

                  {...register("title")}

                  className="w-full border rounded p-2"

                />

                <textarea

                  placeholder="Body"

                  {...register("body")}

                  className="w-full border rounded p-2"

                />

                <select
                  {...register("type")}
                  className="w-full border rounded p-2"
                >

                  {notificationTypes.map(type => (
                    <option
                      key={type}
                      value={type}
                    >
                      {type}
                    </option>
                  ))}

                </select>

                <select
                  {...register("priority")}
                  className="w-full border rounded p-2"
                >

                  {priorities.map(priority => (
                    <option
                      key={priority}
                      value={priority}
                    >
                      {priority}
                    </option>
                  ))}

                </select>

                <div className="flex gap-2">

                  <button

                    type="submit"

                    className="flex-1 bg-blue-600 text-white py-2 rounded"

                  >

                    Send

                  </button>

                  <button

                    type="button"

                    onClick={() => setShowModal(false)}

                    className="flex-1 bg-gray-300 py-2 rounded"

                  >

                    Cancel

                  </button>

                </div>

              </form>

            </div>

          </div>

        )
      }
    </div>
  );
}
