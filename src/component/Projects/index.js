import React from 'react'
import styled from 'styled-components'
import { GitHub, OpenInNew } from '@mui/icons-material'
import { projects } from '../../mydata/constant'

const Projects = () => {
  return (
    <Section id="projects">
      <SectionTitle>Projects</SectionTitle>
      <SectionSubtitle>Selected work and portfolio-ready project concepts.</SectionSubtitle>
      <Grid>
        {projects.map((project) => (
          <ProjectCard key={project.title}>
            <ProjectDate>{project.date}</ProjectDate>
            <ProjectTitle>{project.title}</ProjectTitle>
            <Description>{project.description}</Description>
            <Tags>
              {project.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </Tags>
            <Actions>
              <Action href={project.github} target="_blank" rel="noreferrer">
                <GitHub fontSize="small" />
                Code
              </Action>
              <Action href={project.webapp} target="_blank" rel="noreferrer">
                <OpenInNew fontSize="small" />
                Live
              </Action>
            </Actions>
          </ProjectCard>
        ))}
      </Grid>
    </Section>
  )
}

export default Projects

const Section = styled.section`
  max-width: 1100px;
  margin: 0 auto;
  padding: 80px 24px 40px;
`

const SectionTitle = styled.h2`
  color: ${({ theme }) => theme.text_primary};
  font-size: 36px;
  text-align: center;
  margin-bottom: 10px;
`

const SectionSubtitle = styled.p`
  color: ${({ theme }) => theme.text_secondary};
  text-align: center;
  margin-bottom: 36px;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 680px) {
    grid-template-columns: 1fr;
  }
`

const ProjectCard = styled.article`
  min-height: 360px;
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: linear-gradient(180deg, rgba(25, 25, 36, 0.95), rgba(23, 23, 33, 0.86));
  border-radius: 8px;
  padding: 24px;
`

const ProjectDate = styled.div`
  color: ${({ theme }) => theme.primary};
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 10px;
`

const ProjectTitle = styled.h3`
  color: ${({ theme }) => theme.text_primary};
  font-size: 22px;
  margin-bottom: 12px;
`

const Description = styled.p`
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.65;
  flex: 1;
`

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 18px 0;
`

const Tag = styled.span`
  color: ${({ theme }) => theme.text_primary};
  background: rgba(255, 255, 255, 0.07);
  border-radius: 999px;
  padding: 7px 10px;
  font-size: 12px;
`

const Actions = styled.div`
  display: flex;
  gap: 12px;
`

const Action = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.text_primary};
  border: 1px solid rgba(133, 76, 230, 0.55);
  border-radius: 999px;
  padding: 9px 13px;
  text-decoration: none;
  font-size: 14px;
  transition: 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.primary};
    border-color: ${({ theme }) => theme.primary};
  }
`
