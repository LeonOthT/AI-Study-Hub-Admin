'use client';

import { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { adminApi } from '@/lib/adminApi';
import { Search } from 'lucide-react';

interface Log {
  _id: string;
  accountId: string;
  action: string;
  entityType: string;
  entityId: string;
  metadata: any;
  ipAddress: string;
  userAgent: string;
  createdAt: string;
}

export default function LogsPage() {
  const [logs, setLogs] = useState<Log[]>([]);
  const [loading, setLoading] = useState(false);

  const [tab, setTab] = useState<
    'audit' | 'system' | 'extraction'
  >('audit');

  const [page, setPage] = useState(1);

  const [accountId, setAccountId] = useState('');
  const [entityId, setEntityId] = useState('');

  const [total, setTotal] = useState(0);

  useEffect(() => {
    loadLogs();
  }, [tab, page]);

  const loadLogs = async () => {
    try {
      setLoading(true);

      let res;

      const params: any = {
        page,
        limit: 20,
      };

      if (accountId.trim())
        params.accountId = accountId;

      if (entityId.trim())
        params.entityId = entityId;

      switch (tab) {
        case 'audit':
          res = await adminApi.getAuditLogs(params);
          break;

        case 'system':
          res = await adminApi.getSystemLogs(params);
          break;

        case 'extraction':
          res = await adminApi.getExtractionLogs(params);
          break;
      }

      setLogs(res.data.data);
      setTotal(res.data.meta.total);
    } catch (err) {
      console.error(err);
      toast.error('Cannot load logs');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    setPage(1);
    loadLogs();
  };

    return (
    <div className="space-y-6">
      <Toaster position="top-right" />

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          System Logs
        </h1>

        <p className="text-slate-500 mt-1">
          View Audit / System / Extraction logs
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-3 border-b pb-3">
        {["audit", "system", "extraction"].map((item) => (
          <button
            key={item}
            onClick={() => {
              setTab(item as any);
              setPage(1);
            }}
            className={`px-4 py-2 rounded-lg transition ${
              tab === item
                ? "bg-blue-600 text-white"
                : "bg-slate-200 dark:bg-slate-800"
            }`}
          >
            {item.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <input
          placeholder="Account Id"
          value={accountId}
          onChange={(e) => setAccountId(e.target.value)}
          className="border rounded-lg p-2"
        />

        <input
          placeholder="Entity Id"
          value={entityId}
          onChange={(e) => setEntityId(e.target.value)}
          className="border rounded-lg p-2"
        />

        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white rounded-lg flex items-center justify-center gap-2"
        >
          <Search size={18} />
          Search
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center py-10 text-slate-500">
          Loading...
        </div>
      )}

      {/* Empty */}
      {!loading && logs.length === 0 && (
        <div className="text-center py-12 text-slate-500">
          No logs found
        </div>
      )}

      {/* Logs */}
      <div className="space-y-4">
        {logs.map((log) => (
          <div
            key={log._id}
            className="bg-white dark:bg-slate-900 rounded-lg border p-5 shadow-sm"
          >
            <div className="flex justify-between mb-3">

              <div>

                <h2 className="font-bold text-lg">
                  {log.action}
                </h2>

                <p className="text-sm text-slate-500">
                  {new Date(log.createdAt).toLocaleString()}
                </p>

              </div>

              <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm">
                {log.entityType}
              </span>

            </div>

            <div className="grid md:grid-cols-2 gap-4 text-sm">

              <div>

                <p>
                  <strong>Account:</strong>
                </p>

                <p className="break-all text-slate-600">
                  {log.accountId}
                </p>

              </div>

              <div>

                <p>
                  <strong>Entity:</strong>
                </p>

                <p className="break-all text-slate-600">
                  {log.entityId}
                </p>

              </div>

              <div>

                <p>
                  <strong>IP Address</strong>
                </p>

                <p className="break-all text-slate-600">
                  {log.ipAddress || "-"}
                </p>

              </div>

              <div>

                <p>
                  <strong>User Agent</strong>
                </p>

                <p className="break-all text-slate-600">
                  {log.userAgent || "-"}
                </p>

              </div>

            </div>

            <div className="mt-5">

              <h3 className="font-semibold mb-2">
                Metadata
              </h3>

              <pre className="bg-slate-100 dark:bg-slate-800 rounded-lg p-4 overflow-x-auto text-xs">
                {JSON.stringify(log.metadata, null, 2)}
              </pre>

            </div>

          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center">

        <p className="text-sm text-slate-500">
          Total Logs: {total}
        </p>

        <div className="flex gap-2">

          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-4 py-2 rounded border disabled:opacity-40"
          >
            Previous
          </button>

          <span className="px-4 py-2">
            Page {page}
          </span>

          <button
            disabled={logs.length < 20}
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 rounded border disabled:opacity-40"
          >
            Next
          </button>

        </div>

      </div>
    </div>
  );
}