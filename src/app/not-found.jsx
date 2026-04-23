export default function NotFound() {
  return (
    <div className="h-screen flex flex-col justify-center items-center text-center">
      <h1 className="text-5xl font-bold text-red-500">404</h1>
      <p className="text-xl mt-4">Page Not Found</p>

      <a 
        href="/" 
        className="mt-6 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Go Home
      </a>
    </div>
  );
}
