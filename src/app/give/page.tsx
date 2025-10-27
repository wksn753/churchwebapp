export default function GivePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-4xl font-bold mb-6 text-gray-800">Support Our Mission</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-xl text-center">
        Your generous contributions help us continue our work and make a positive impact in our community.
      </p>
      <a
        href="https://www.example.com/donate"
        target="_blank"
        rel="noopener noreferrer"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
      >
        Donate Now
      </a>
    </div>
  );
}