import React from 'react';
import { Row, Col } from 'antd';
import SectionHeader from '../../molecules/SectionHeader/SectionHeader';
import SkillCard from '../../molecules/SkillCard/SkillCard';
import { skills, skillCategories } from '../../constants/data';

const Skills: React.FC = () => {
  const frontendSkills = skills
    .filter((skill) => skill.category === 'frontend')
    .map((skill) => skill.name);
  const backendSkills = skills
    .filter((skill) => skill.category === 'backend')
    .map((skill) => skill.name);
  const databaseSkills = skills
    .filter((skill) => skill.category === 'database')
    .map((skill) => skill.name);
  const architectureSkills = skills
    .filter((skill) => skill.category === 'architecture')
    .map((skill) => skill.name);

  return (
    <section id="skills" className="section">
      <SectionHeader
        title="Habilidades Técnicas"
        subtitle="Tecnologías y herramientas que domino"
      />
      <Row gutter={[24, 24]}>
        <Col xs={24} sm={24} md={12} lg={6}>
          <SkillCard
            title={skillCategories.frontend.title}
            icon={skillCategories.frontend.icon}
            description={skillCategories.frontend.description}
            skills={frontendSkills}
          />
        </Col>
        <Col xs={24} sm={24} md={12} lg={6}>
          <SkillCard
            title={skillCategories.backend.title}
            icon={skillCategories.backend.icon}
            description={skillCategories.backend.description}
            skills={backendSkills}
          />
        </Col>
        <Col xs={24} sm={24} md={12} lg={6}>
          <SkillCard
            title={skillCategories.database.title}
            icon={skillCategories.database.icon}
            description={skillCategories.database.description}
            skills={databaseSkills}
          />
        </Col>
        <Col xs={24} sm={24} md={12} lg={6}>
          <SkillCard
            title={skillCategories.architecture.title}
            icon={skillCategories.architecture.icon}
            description={skillCategories.architecture.description}
            skills={architectureSkills}
          />
        </Col>
      </Row>
    </section>
  );
};

export default Skills;

