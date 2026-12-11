import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import ProjectGallery from '../components/ProjectGallery'
import CTASection from '../components/CTASection'
import { projects, projectCategories } from '../data/projects'
import { photos } from '../data/images'

export default function Projects() {
  return (
    <>
      <Seo
        title="Our Projects – Excavation & Earthmoving Gallery"
        description="Photo gallery of excavation, foundation, land development, site preparation, JCB and earthmoving work by Arohi Developers, Pune."
        path="/projects"
      />
      <PageHero
        crumb="Projects"
        eyebrow="Our Projects"
        title="Excavation & Earthmoving Project Gallery"
        intro="Browse the types of work we carry out, from foundation excavation to land development."
        image={photos.aerialEarthworks}
      />
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Gallery" title="Our Work on Site" intro="Use the filters to browse by type of work. Tap any photo to view it larger." />
          <div className="mt-12">
            <ProjectGallery projects={projects} categories={projectCategories} />
          </div>
        </div>
      </section>
      <CTASection />
    </>
  )
}
