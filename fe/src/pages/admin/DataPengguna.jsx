import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import AdminLayout from "../../components/layout/AdminLayout";

export default function DataPengguna() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [roleFilter, setRoleFilter] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [showBackdrop, setShowBackdrop] = useState(false);

  const token = localStorage.getItem("token");

  /* ================= FETCH USERS ================= */
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        "http://localhost:5000/api/data-pengguna",
        {
          headers: { Authorization: `Bearer ${token}` },
          params: roleFilter ? { role: roleFilter } : {},
        }
      );

      setUsers(res.data.data);
      setFilteredUsers(res.data.data);
    } catch {
      toast.error("Gagal mengambil data pengguna");
    } finally {
      setLoading(false);
    }
  }, [token, roleFilter]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  /* ================= SEARCH ================= */
  useEffect(() => {
    const keyword = search.toLowerCase();
    setFilteredUsers(
      users.filter(
        (u) =>
          u.username?.toLowerCase().includes(keyword) ||
          u.email?.toLowerCase().includes(keyword) ||
          u.role?.toLowerCase().includes(keyword)
      )
    );
  }, [search, users]);

  /* ================= UPDATE ROLE ================= */
  const handleUpdateRole = async (id, newRole) => {
    try {
      await axios.put(
        `http://localhost:5000/api/data-pengguna/${id}/role`,
        { role: newRole },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Role berhasil diperbarui");
      fetchUsers();
    } catch {
      toast.error("Gagal mengubah role");
    }
  };

  /* ================= DELETE ================= */
  const handleDelete = (id) => {
    setShowBackdrop(true);

    toast(
      ({ closeToast }) => (
        <div className="text-sm text-center">
          <p className="mb-4 font-medium">
            Yakin ingin menghapus pengguna ini?
          </p>

          <div className="flex justify-center gap-3">
            <button
              onClick={async () => {
                try {
                  await axios.delete(
                    `http://localhost:5000/api/data-pengguna/${id}`,
                    {
                      headers: { Authorization: `Bearer ${token}` },
                    }
                  );
                  toast.success("Pengguna berhasil dihapus");
                  fetchUsers();
                } catch {
                  toast.error("Gagal menghapus pengguna");
                }
                closeToast();
                setShowBackdrop(false);
              }}
              className="bg-red-500 text-white px-4 py-1.5 rounded-full hover:bg-red-600"
            >
              Hapus
            </button>

            <button
              onClick={() => {
                closeToast();
                setShowBackdrop(false);
              }}
              className="bg-gray-200 px-4 py-1.5 rounded-full hover:bg-gray-300"
            >
              Batal
            </button>
          </div>
        </div>
      ),
      {
        position: "top-center",
        autoClose: false,
        closeButton: false,
        closeOnClick: false,
        draggable: false,
        className: "toast-modal",
      }
    );
  };

  return (
    <AdminLayout>
      {showBackdrop && <div className="toast-backdrop" />}

      {/* ===== HEADER ===== */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-blue-600">
          Data Pengguna
        </h1>
        <p className="text-gray-500">SMPN 1 Kamal</p>
      </div>

      {/* ===== CARD ===== */}
      <div className="bg-white rounded-xl shadow p-5">
        {/* FILTER */}
        <div className="flex flex-col md:flex-row md:justify-between gap-4 mb-4">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="border rounded-lg px-4 py-2 text-sm md:w-64
                       bg-blue-50 border-blue-200 focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Semua Role</option>
            <option value="guru">Guru</option>
            <option value="pimpinan">Pimpinan</option>
            <option value="admin">Admin</option>
          </select>

          <input
            type="text"
            placeholder="Cari username / email / role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-4 py-2 text-sm md:w-72"
          />
        </div>

        {loading ? (
          <p className="py-6 text-center">Loading...</p>
        ) : (
          <>
            {/* ===== DESKTOP TABLE ===== */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="px-4 py-3 text-left">No</th>
                    <th className="px-4 py-3 text-left">Username</th>
                    <th className="px-4 py-3 text-left">Email</th>
                    <th className="px-4 py-3 text-left">Role</th>
                    <th className="px-4 py-3 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u, i) => (
                    <tr key={u.id} className="border-t hover:bg-gray-50">
                      <td className="px-4 py-3">{i + 1}</td>
                      <td className="px-4 py-3">{u.username}</td>
                      <td className="px-4 py-3">{u.email}</td>
                      <td className="px-4 py-3">
                        <select
                          value={u.role}
                          onChange={(e) =>
                            handleUpdateRole(u.id, e.target.value)
                          }
                          className="px-3 py-1 rounded-full text-xs
                                     bg-green-100 border border-green-300"
                        >
                          <option value="guru">Guru</option>
                          <option value="pimpinan">Pimpinan</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => handleDelete(u.id)}
                          className="bg-red-500 text-white px-4 py-1.5
                                     rounded-full text-xs hover:bg-red-600"
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan="5" className="text-center py-6 text-gray-500">
                        Data tidak ditemukan
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* ===== MOBILE CARD ===== */}
            <div className="md:hidden space-y-4">
              {filteredUsers.map((u) => (
                <div
                  key={u.id}
                  className="bg-white rounded-xl shadow p-4 space-y-2"
                >
                  <p className="font-semibold">{u.username}</p>
                  <p className="text-sm">{u.email}</p>

                  <select
                    value={u.role}
                    onChange={(e) =>
                      handleUpdateRole(u.id, e.target.value)
                    }
                    className="w-full px-3 py-2 rounded-full text-sm
                               bg-green-100 border border-green-300"
                  >
                    <option value="guru">Guru</option>
                    <option value="pimpinan">Pimpinan</option>
                    <option value="admin">Admin</option>
                  </select>

                  <button
                    onClick={() => handleDelete(u.id)}
                    className="w-full bg-red-500 text-white py-2
                               rounded-full hover:bg-red-600"
                  >
                    Hapus
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </AdminLayout>
  );
}
