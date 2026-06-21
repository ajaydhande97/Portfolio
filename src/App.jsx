import NavbarComponent from "./components/NavbarComponent";
import HeroSection from "./components/HeroSection";
import ExperienceSection from "./components/ExperienceSection";
import SkillsSection from "./components/SkillsSection";
import AchievementSection from "./components/AchievementSection";
import EducationSection from "./components/EducationSection";
import ContactSection from "./components/ContactSection";
import FooterSection from "./components/FooterSection";

function App() {
  return (
    <div id="portfolio">

      <NavbarComponent />

      <HeroSection />

      <ExperienceSection />

      <SkillsSection />

      <AchievementSection />

      <EducationSection />

      <ContactSection />

      <FooterSection />

    </div>
  );
}

export default App;