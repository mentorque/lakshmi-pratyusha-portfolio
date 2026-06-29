import SectionHeading from "@/components/ui/SectionHeading";
import SectionReveal from "@/components/ui/SectionReveal";
import { skillCategories } from "@/config/site";

const Skills = () => (
  <section id="skills" className="section section--skills">
    <div className="container">
      <SectionHeading
        index="02"
        title="Skills"
        description="Comprehensive testing, ETL, database, and tooling expertise built across 5.5+ years in quality engineering."
      />

      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <SectionReveal key={category.title} delay={index * 0.08}>
            <article className="panel skill-card">
              <h3>{category.title}</h3>
              <div className="tag-row">
                {category.skills.map((skill) => (
                  <span key={skill} className="tag tag--soft">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          </SectionReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
