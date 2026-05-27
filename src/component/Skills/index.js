import React from 'react'
import styled from 'styled-components'
import { skills } from '../../mydata/constant'

const Skills = () => {
  return (
    <Section id="skills">
      <SectionTitle>Skills</SectionTitle>
      <SectionSubtitle>Technologies I use to design, build, and publish modern applications.</SectionSubtitle>
      <Grid>
        {skills.map((group) => (
          <Card key={group.title}>
            <CardTitle>{group.title}</CardTitle>
            <Tags>
              {group.skills.map((skill) => (
                <Tag key={skill}>{skill}</Tag>
              ))}
            </Tags>
          </Card>
        ))}
      </Grid>
    </Section>
  ) 
}

export default Skills

const Section = styled.section`
  max-width: 1100px;
  margin: 0 auto;
  padding: 90px 24px 40px;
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
  max-width: 680px;
  margin: 0 auto 36px;
  line-height: 1.7;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`

const Card = styled.article`
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(25, 25, 36, 0.78);
  border-radius: 8px;
  padding: 24px;
`

const CardTitle = styled.h3`
  color: ${({ theme }) => theme.text_primary};
  font-size: 22px;
  margin-bottom: 18px;
`

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`

const Tag = styled.span`
  color: ${({ theme }) => theme.text_primary};
  border: 1px solid rgba(133, 76, 230, 0.45);
  background: rgba(133, 76, 230, 0.12);
  border-radius: 999px;
  padding: 8px 12px;
  font-size: 14px;
`
