import React from 'react';
import { motion } from 'framer-motion';
import { AnimatedTitle, AnimatedDivider, TiltCard, EASE_OUT, staggeredReveal } from '../AnimatedComponents';
import {
  BlogCard,
  CardBody,
  CardInfo,
  ExternalLinks,
  GridContainer,
  HeaderThree,
  Hr,
  Tag,
  TagList,
  TitleContent,
  UtilityList,
  Img,
  ImgWrapper,
  Badge,
  CategoryTitle,
  StackLabel,
  PrivateNote,
} from './ProjectsStyles';
import { Section } from '../../styles/GlobalComponents';
import { projectCategories } from '../../constants/constants';

const catVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

// Cards in a category come in one after another once the category reveals.
const cardVariants = staggeredReveal(0.2, 0.15);

const ProjectCard = ({ project: p, lead, featured, compact }) => (
  <TiltCard>
    <BlogCard $lead={lead} $featured={featured} $compact={compact} data-lead={lead ? 'true' : undefined}>
      {p.badge && <Badge $type={p.badge}>{p.badge}</Badge>}
      <ImgWrapper $lead={lead} $compact={compact}>
        <Img src={p.image} alt={p.title} loading="lazy" $lead={lead} />
      </ImgWrapper>
      <CardBody>
        <TitleContent>
          <HeaderThree $title $compact={compact}>{p.title}</HeaderThree>
          <Hr />
        </TitleContent>
        <CardInfo className="card-info" $compact={compact}>{p.description}</CardInfo>
        <div>
          <StackLabel>Stack</StackLabel>
          <TagList $lead={lead} $compact={compact}>
            {p.tags.map((t, j) => (
              <motion.div
                key={j}
                whileHover={{ scale: 1.08, y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <Tag>{t}</Tag>
              </motion.div>
            ))}
          </TagList>
        </div>
        <UtilityList $lead={lead}>
          {p.privateNote && <PrivateNote>{p.privateNote}</PrivateNote>}
          {p.visit !== '' && (
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ExternalLinks href={p.visit} target="_blank" rel="noopener noreferrer">
                {p.visitLabel || 'Visit'}
              </ExternalLinks>
            </motion.div>
          )}
          {p.visitpreview !== '' && (
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ExternalLinks href={p.visitpreview} target="_blank" rel="noopener noreferrer">
                Visit Preview
              </ExternalLinks>
            </motion.div>
          )}
        </UtilityList>
      </CardBody>
    </BlogCard>
  </TiltCard>
);

const ProjectGrid = ({ items, featured, compact }) => (
  <GridContainer $featured={featured} $compact={compact}>
    {items.map((p, i) => (
      <motion.div
        key={p.id}
        custom={i}
        variants={cardVariants}
        whileHover={{ y: compact ? -6 : -10, transition: { duration: 0.3 } }}
      >
        <ProjectCard
          project={p}
          lead={featured && i === 0}
          featured={featured}
          compact={compact}
        />
      </motion.div>
    ))}
  </GridContainer>
);

const Projects = () => (
  <Section $nopadding id="projects">
    <AnimatedTitle spaced eyebrow="03 — Work">Projects</AnimatedTitle>

    {projectCategories.map((cat, catIndex) => {
      const featured = cat.items.filter((p) => p.featured);
      const rest = cat.items.filter((p) => !p.featured);

      return (
        <motion.div
          key={catIndex}
          variants={catVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "200px" }}
        >
          <CategoryTitle $color={cat.color}>{cat.category}</CategoryTitle>

          {featured.length > 0 && <ProjectGrid items={featured} featured />}
          {rest.length > 0 && (
            <ProjectGrid items={rest} compact={featured.length > 0} />
          )}
        </motion.div>
      );
    })}

    <AnimatedDivider $divider />
  </Section>
);

export default Projects;
