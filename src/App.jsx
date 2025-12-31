import Footer from "./Components/Footer";
import Form from "./Components/Form";
import Header from "./Components/Header";
import Hero from "./Components/Hero";

export default function App() {
  return (
    <>
      <div className="bg-neutral-900 text-white">
        {/* Header */}
        <Header />
        {/* Form */}
        <Form />
        {/* Hero */}
        <Hero />

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}
