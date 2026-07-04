import { ErrorBoundary } from "../components/ErrorBoundary";
import { Hero } from "../components/sections/Hero";
import { About } from "../components/sections/About";
import { Skills } from "../components/sections/Skills";
import { Projects } from "../components/sections/Projects";
import { Experience } from "../components/sections/Experience";
import { EducationCertifications } from "../components/sections/EducationCertifications";
import { Services } from "../components/sections/Services";
import { Testimonials } from "../components/sections/Testimonials";
import { Blog } from "../components/sections/Blog";
import { Contact } from "../components/sections/Contact";
import { Camera } from "../components/sections/Camera";

const SECTIONS = [
  Hero,
  About,
  Skills,
  Projects,
  Camera, // New Camera section
  Experience,
  EducationCertifications,
  Services,
  Testimonials,
  Blog,
  Contact,
];

export default function Home() {
  return (
    <>
      {SECTIONS.map((Section, i) => (
        <ErrorBoundary key={Section.name ?? i}>
          <Section />
        </ErrorBoundary>
      ))}
    </>
  );
}