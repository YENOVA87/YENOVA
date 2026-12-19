
import { MotionConfig } from 'framer-motion';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Content from './components/Content';
import Stream from './components/Stream';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#05050d] text-white">

        <Navbar />

        <main>
          <div id="home">
            <Hero />
          </div>

          <div
            id="about"
            style={{
              contentVisibility: 'auto',
              containIntrinsicSize: 'auto 700px',
            }}
          >
            <About />
          </div>

          <div
            id="content"
            style={{
              contentVisibility: 'auto',
              containIntrinsicSize: 'auto 800px',
            }}
          >
            <Content />
          </div>

          <div
            id="stream"
            style={{
              contentVisibility: 'auto',
              containIntrinsicSize: 'auto 700px',
            }}
          >
            <Stream />
          </div>

          <div
            id="contact"
            style={{
              contentVisibility: 'auto',
              containIntrinsicSize: 'auto 600px',
            }}
          >
            <Contact />
          </div>
        </main>

        <Footer />

      </div>
    </MotionConfig>
  );
}

export default App;
