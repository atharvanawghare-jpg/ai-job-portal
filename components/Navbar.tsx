import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link href="/">
          <h1 className="text-2xl font-bold text-blue-600 cursor-pointer">
            AI Job Portal
          </h1>
        </Link>

        <div className="space-x-6 flex items-center">

          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>

          <Link href="/#jobs" className="hover:text-blue-600">
            Jobs
          </Link>

          <Link href="/post-job" className="hover:text-blue-600">
            Post Job
          </Link>

          <Link href="/login">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Login
            </button>
          </Link>

        </div>

      </div>
    </nav>
  );
}