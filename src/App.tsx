/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import AboutSection from "./components/AboutSection";
import PortfolioSection from "./components/PortfolioSection";
import Articles from "./components/Articles";
import Footer from "./components/Footer";
import PortfolioGrid from "./components/PortfolioGrid";
import Experience from "./components/Experience";
import Certificates from "./components/Certificates";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="min-h-screen bg-white selection:bg-[#FFD93D] selection:text-black">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main>
        {activeTab === "home" && (
          <>
            <Hero setActiveTab={setActiveTab} />
            <Services />
            <AboutSection setActiveTab={setActiveTab} />
            <PortfolioSection setActiveTab={setActiveTab} />
            <Articles />
          </>
        )}

        {activeTab === "about" && (
          <div className="pt-20">
            <AboutSection 
              setActiveTab={setActiveTab} 
              showButton={false} 
              title={<>关于 <span className="bg-[#4A90E2] text-white px-4 inline-block transform rotate-1">姚可望</span></>}
            />
            <Certificates />
            <Experience />
            <Services />
          </div>
        )}

        {activeTab === "portfolio" && (
          <div className="pt-20">
            <PortfolioGrid />
            <Articles />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
