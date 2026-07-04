import ChatWidget from "../components/ChatWidget";
import AuthNav from "../components/AuthNav";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">

      {/* Navigation */}
      <div className="flex justify-end p-6">
        <AuthNav />
      </div>

      <section className="max-w-5xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold mb-4">
          Welcome to My Website
        </h1>

        <p className="text-gray-700 max-w-2xl">
          This is the normal public website page. Visitors can use the chatbot
          in the bottom-right corner, but they cannot upload documents.
        </p>
      </section>

      <ChatWidget />
    </main>
  );
}