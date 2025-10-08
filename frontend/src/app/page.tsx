import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4 gap-6">
      <div className="text-2xl font-semibold">Welcome to User Management</div>

  
      <div className="flex flex-col md:flex-row gap-4 mt-6">
        <Link
          href="/register"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Create User
        </Link>
        <Link
          href="/users"
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          View/Edit/Delete Users
        </Link>
      </div>
    </div>
  );
}
