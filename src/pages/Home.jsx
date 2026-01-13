import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import ReactSkills from '../components/ReactSkills';
import Projects from '../components/Projects';
import Certificates from '../components/Certificates';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <About />
                <ReactSkills />
                <Projects />
                <Certificates />
                <Contact />
            </main>
            <Footer />
        </>
    );
};

export default Home;
