
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  Code2,
  BrainCircuit,
  GraduationCap,
  Menu,
  Sparkles,
} from "lucide-react";

import NexoraCore from "../components/NexoraCore";
import "../App.css";

export default function HomePage() {
  return (
    <main className="nexora">

      {/* NAVIGATION */}
      <nav className="navbar">

        <Link to="/" className="logo">
          <span className="logo-icon">N</span>
          NEXORA
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/learning">Learning</Link>
          <Link to="/code-arena">Practice</Link>
          <Link to="/interview-studio">Interview</Link>
        </div>

        <div className="nav-actions">
          <Link to="/login" className="login-btn">
            Login
          </Link>

          <Link to="/register" className="primary-btn">
            Get Started
            <ArrowRight size={16} />
          </Link>
        </div>

        <button className="mobile-menu" aria-label="Open Menu">
          <Menu size={24} />
        </button>

      </nav>


      {/* HERO SECTION */}
      <section className="hero">

        <div className="hero-content">

          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Sparkles size={16} />
            THE NEXT GENERATION OF LEARNING
          </motion.div>


          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Beyond
            <br />
            the <span>Code.</span>
          </motion.h1>


          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Your future as a developer starts here.
            Explore, learn, and practice with NEXORA.
          </motion.p>


          <p className="hero-description">
            Explore new technologies, master programming,
            prepare for technical interviews and evolve into
            the developer you aspire to become.
          </p>


          <div className="hero-buttons">

            <Link to="/explore" className="primary-btn large-btn">
              Start Your Journey
              <ArrowRight size={18} />
            </Link>

            <Link to="/explore" className="secondary-btn large-btn">
              Explore Universe
            </Link>

          </div>


          <div className="hero-note">
            <span className="status-dot"></span>
            YOUR JOURNEY. YOUR EVOLUTION.
          </div>

        </div>


        {/* 3D NEXORA CORE */}
        <div className="hero-visual">

          <div className="core-label">
            <span className="status-dot"></span>
            NEXORA CORE / ACTIVE
          </div>


          <div className="core-container">
            <NexoraCore />
          </div>


          {/* FLOATING TECHNOLOGY LABELS */}

          <div className="orbit-label label-one">
            <Code2 size={18} />
            CODE
          </div>

          <div className="orbit-label label-two">
            <BrainCircuit size={18} />
            INTELLIGENCE
          </div>

          <div className="orbit-label label-three">
            <GraduationCap size={18} />
            KNOWLEDGE
          </div>

          <div className="orbit-label label-four">
            <Sparkles size={18} />
            CREATIVITY
          </div>

          <div className="orbit-label label-five">
            <ArrowRight size={18} />
            EVOLUTION
          </div>

          <div className="orbit-label label-six">
            <Sparkles size={18} />
            INNOVATION
          </div>

        </div>

      </section>


      {/* STATS SECTION */}
      <section className="stats" id="explore">

        <div className="stat-item">
          <h2>01</h2>
          <p>Learn Without Limits</p>
        </div>

        <div className="stat-item">
          <h2>02</h2>
          <p>Build Real Skills</p>
        </div>

        <div className="stat-item">
          <h2>03</h2>
          <p>Prepare For Your Future</p>
        </div>

        <div className="stat-item">
          <h2>∞</h2>
          <p>Possibilities To Explore</p>
        </div>

      </section>


      {/* LEARNING PREVIEW */}
      <section className="learning-preview" id="learning">

        <div>

          <span className="section-label">
            YOUR NEXT CHAPTER
          </span>

          <h2>
            Knowledge is your
            <span> superpower.</span>
          </h2>

          <p>
            Discover the technologies that will shape your future.
          </p>

          <Link to="/explore" className="primary-btn large-btn">
            Discover Learning Paths
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>


      {/* FOOTER */}
      <footer>

        <Link to="/" className="logo">
          <span className="logo-icon">N</span>
          NEXORA
        </Link>

        <p>Explore. Learn. Evolve.</p>

        <span>© 2026 NEXORA. All rights reserved.</span>

      </footer>

    </main>
  );
}