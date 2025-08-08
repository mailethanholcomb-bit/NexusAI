import React from "react";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="bg-gray-100 py-20 px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">NexusAI</h1>
        <p className="text-lg md:text-xl max-w-xl mx-auto">
          Where AI meets business. Empowering students to build, apply, and leverage intelligent systems.
        </p>
        <div className="mt-8">
          <button className="bg-black text-white px-6 py-3 rounded-2xl shadow-md hover:bg-gray-800">
            Join the Movement
          </button>
        </div>
      </section>

      <section className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6 text-center">What We Do</h2>
        <div className="grid md:grid-cols-3 gap-8 text-left">
          <div>
            <h3 className="text-xl font-bold mb-2">Phase 1: Acquisition</h3>
            <p>Cold calling, email outreach, and creative marketing strategies that convert and retain customers.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">Phase 2: Automation</h3>
            <p>Building AI tools and systems to replace repetitive tasks and scale efficiently.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">Phase 3: Scaling</h3>
            <p>Unlocking deal flow, scaling operations, and preparing for business acquisition opportunities.</p>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white text-center py-6">
        <p>&copy; {new Date().getFullYear()} NexusAI @ Georgia State University</p>
      </footer>
    </main>
  );
}
