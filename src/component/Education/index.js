import React from 'react'
import styled from 'styled-components'
import { education, experiences } from '../../mydata/constant'

const Education = () => {
  return (
    <Section id="education">
      <SectionTitle>Experience & Education</SectionTitle>
      <Columns>
        <Column>
          <ColumnTitle>Experience</ColumnTitle>
          {experiences.map((item) => (
            <TimelineCard key={`${item.role}-${item.company}`}>
              <Meta>{item.date}</Meta>
              <ItemTitle>{item.role}</ItemTitle>
              <ItemSubTitle>{item.company}</ItemSubTitle>
              <Description>{item.desc}</Description>
              <SkillRow>
                {item.skills.map((skill) => (
                  <Skill key={skill}>{skill}</Skill>
                ))}
              </SkillRow>
            </TimelineCard>
          ))}
        </Column>
        <Column>
          <ColumnTitle>Education</ColumnTitle>
          {education.map((item) => (
            <TimelineCard key={item.school}>
              <Meta>{item.date}</Meta>
              <ItemTitle>{item.degree}</ItemTitle>
              <ItemSubTitle>{item.school}</ItemSubTitle>
              <Description>{item.desc}</Description>
              <Grade>{item.grade}</Grade>
            </TimelineCard>
          ))}
        </Column>
      </Columns>
    </Section>
  )
}

export default Education

const Section = styled.section`
  max-width: 1100px;
  margin: 0 auto;
  padding: 60px 24px 90px;
`

const SectionTitle = styled.h2`
  color: ${({ theme }) => theme.text_primary};
  font-size: 36px;
  text-align: center;
  margin-bottom: 36px;
`

const Columns = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 22px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`

const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const ColumnTitle = styled.h3`
  color: ${({ theme }) => theme.primary};
  font-size: 22px;
`

const TimelineCard = styled.article`
  border-left: 3px solid ${({ theme }) => theme.primary};
  background: rgba(25, 25, 36, 0.78);
  border-radius: 8px;
  padding: 22px;
`

const Meta = styled.div`
  color: ${({ theme }) => theme.text_secondary};
  font-size: 13px;
  margin-bottom: 8px;
`

const ItemTitle = styled.h4`
  color: ${({ theme }) => theme.text_primary};
  font-size: 20px;
  margin-bottom: 4px;
`

const ItemSubTitle = styled.div`
  color: ${({ theme }) => theme.text_secondary};
  font-weight: 600;
  margin-bottom: 12px;
`

const Description = styled.p`
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.7;
`

const SkillRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
`

const Skill = styled.span`
  color: ${({ theme }) => theme.text_primary};
  background: rgba(255, 255, 255, 0.07);
  border-radius: 999px;
  padding: 7px 10px;
  font-size: 13px;
`

const Grade = styled.div`
  color: ${({ theme }) => theme.primary};
  margin-top: 14px;
  font-weight: 700;
`
