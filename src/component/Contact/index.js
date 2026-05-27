import React from 'react'
import styled from 'styled-components'
import { Email, GitHub, LinkedIn, Phone } from '@mui/icons-material'
import { Bio } from '../../mydata/constant'

const Contact = () => {
  return (
    <Section id="contact">
      <Title>Let&apos;s Build Something</Title>
      <Text>
        I am open to internships, junior developer roles, freelance work, and collaborative projects.
      </Text>
      <Actions>
        <Button href={Bio.email}>
          <Email fontSize="small" />
          Email Me
        </Button>
        <Button href={Bio.phone}>
          <Phone fontSize="small" />
          Call Me
        </Button>
        <Button href={Bio.github} target="_blank" rel="noreferrer">
          <GitHub fontSize="small" />
          GitHub
        </Button>
        <Button href={Bio.linkedin} target="_blank" rel="noreferrer">
          <LinkedIn fontSize="small" />
          LinkedIn
        </Button>
      </Actions>
    </Section>
  )
}

export default Contact

const Section = styled.section`
  max-width: 1100px;
  margin: 0 auto;
  padding: 70px 24px 90px;
  text-align: center;
`

const Title = styled.h2`
  color: ${({ theme }) => theme.text_primary};
  font-size: 36px;
  margin-bottom: 12px;
`

const Text = styled.p`
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.7;
  max-width: 650px;
  margin: 0 auto 28px;
`

const Actions = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
`

const Button = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.white};
  background: ${({ theme }) => theme.primary};
  border: 1px solid ${({ theme }) => theme.primary};
  border-radius: 999px;
  padding: 12px 18px;
  text-decoration: none;
  font-weight: 600;
  transition: 0.2s ease;

  &:hover {
    filter: brightness(1.12);
    transform: translateY(-2px);
  }
`
