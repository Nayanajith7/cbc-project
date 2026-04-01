export default function AdminPage() {
  return (
    <div
  className="flex h-screen bg-cover bg-center"
  style={{ backgroundImage: "url('/image.jpg')" }}
>

      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white p-5">
        <h1 className="text-2xl font-bold mb-8">Admin Panel</h1>

        <ul className="space-y-4">
          <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">
            Dashboard
          </li>
          <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">
            Products
          </li>
          <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">
            Orders
          </li>
          <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">
            Users
          </li>
          <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">
            Settings
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">

        {/* Top Bar */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Dashboard</h2>
          <button className="bg-red-500 text-white px-4 py-2 rounded">
            Logout
          </button>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500">Total Products</h3>
            <p className="text-2xl font-bold">120</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500">Total Orders</h3>
            <p className="text-2xl font-bold">80</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500">Total Users</h3>
            <p className="text-2xl font-bold">45</p>
          </div>

        </div>

      </div>

    </div>
  )
}