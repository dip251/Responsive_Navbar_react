
import React from "react";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <main className="pt-20">
        <section
          id="home"
          className="min-h-screen flex items-center justify-center bg-gray-100"
        >
          <h1 className="text-4xl font-bold text-gray-800">
            Welcome to My Website
          </h1>
        </section>

        <section id="about" className="min-h-screen p-10">
          <h1 className="text-3xl font-bold">About Us</h1>
        </section>

        <section id="services" className="min-h-screen p-10">
          <h1 className="text-3xl font-bold">Our Services</h1>
        </section>

        <section id="projects" className="min-h-screen p-10">
          <h1 className="text-3xl font-bold">Our Projects</h1>
        </section>

        <section id="contact" className="min-h-screen p-10">
          <h1 className="text-3xl font-bold">Contact Us</h1>
        </section>
      </main>
    </>
  );
}

export default App;
