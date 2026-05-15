export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-sm border text-center">
        <h1 className="text-4xl font-bold text-red-600">
          Access Denied
        </h1>

        <p className="text-gray-500 mt-4">
          You do not have permission
          to access this page.
        </p>
      </div>
    </div>
  );
}