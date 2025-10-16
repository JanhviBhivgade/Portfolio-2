import Header from "./components/Header";
import About from "./components/About";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import Experience from "./components/Experience";
import Skills from "./components/Skills";


function App() {
  return (
    <div className="w-full overflow-x-hidden">
      <Header />
      <About />
      <Experience/>
      <Projects />
      <Skills/>
      <Footer />
    </div>
  );
}

export default App;
