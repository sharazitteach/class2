export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to Project 2</h1>
      <p className="text-lg text-gray-600 mb-6">A simple layout with a single image.</p>
      <img
        src="/shari.jpg"
        alt="Cute Kitten"
        className="rounded-xl shadow-lg"
      />
    </main>
  );
}
