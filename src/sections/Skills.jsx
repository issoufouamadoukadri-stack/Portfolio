import SectionTitle from '../components/SectionTitle';
import SkillCard from '../components/SkillCard';
import { skillCategories } from '../data/skills';

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="site-container">
        <SectionTitle
          tag="MES COMPÉTENCES"
          title="Compétences techniques"
          subtitle="Technologies, outils de Data Science, frameworks d'intelligence artificielle et bases de données utilisés dans mes projets."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {skillCategories.map((category, index) => (
            <SkillCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
