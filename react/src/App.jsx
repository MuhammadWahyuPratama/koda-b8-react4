import { useEffect, useState } from "react";
import { FaSearch, FaUserCircle } from "react-icons/fa";
import filter from "./lib/filter";

/**
 * Komponen utama aplikasi Contact List.
 *
 * Mengambil data user dari API, melakukan pencarian berdasarkan nama,
 * dan menampilkan daftar user yang telah difilter.
 *
 * @returns {JSX.Element} Tampilan utama aplikasi Contact List.
 */

function App() {
  const [users, setUsers] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    /**
     * Mengambil data user dari API dan menyimpannya ke state.
     *
     * @async
     * @returns {Promise<void>}
     */
    async function getUsers() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );

        const data = await response.json();

        setUsers(data);
      } catch (err) {
        setError("Gagal mengambil data.");
      } finally {
        setLoading(false);
      }
    }

    getUsers();
  }, []);

  const filteredUsers = filter(users, keyword);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-2xl font-semibold">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center text-red-600 text-2xl font-semibold">
        {error}
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-gray-500 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-white">Contact List</h1>
          <p className="text-gray-300 mt-2">Search contacts by their name</p>
        </header>

        <nav className="max-w-xl mx-auto mb-10">
          <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 shadow-lg">
            <FaSearch className="text-gray-500" size={20} />

            <input
              type="text"
              placeholder="Search contact..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full outline-none text-gray-700 placeholder:text-gray-400"
            />
          </div>
        </nav>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <div
                key={user.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl cursor-pointer transition-all duration-300 p-6 hover:-translate-y-2"
              >
                <div className="w-20 h-20 rounded-full bg-red-100 flex justify-center items-center mx-auto">
                  <FaUserCircle className="text-red-700" size={36} />
                </div>

                <div className="mt-5 text-center">
                  <h2 className="text-xl font-bold text-gray-800">
                    {user.name}
                  </h2>

                  <p className="text-gray-500 text-sm mt-2 break-all">
                    {user.email}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center text-white text-xl font-medium">
              User tidak ditemukan 😥
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
