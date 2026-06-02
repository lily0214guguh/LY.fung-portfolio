import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Divider from './components/Divider/Divider';
import AboutSection from './components/AboutSection/AboutSection';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Divider />
        <AboutSection />
      </main>
    </div>
  );
}

export default App;
