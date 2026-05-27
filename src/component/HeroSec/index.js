import React from 'react'
import { GitHub, Instagram, Mail, Twitter } from '@mui/icons-material'
import { HeroContainer, HeroBg, HeroLeftContainer, Image, HeroRightContainer, HeroInnerContainer, TextLogo, Title, Span, SubTitles, SocialMediaIcons, SocialMediaIcon, ResumeButton } from './HeroStyles'
import { Bio } from '../../mydata/constant'
import Typewriter from 'typewriter-effect'
import Img from '../../image/  aaaa.jpeg'
import BgAnimation from '../HeroAnima'

const HeroSec = () => {
  return (
      <div id="about">
        <HeroContainer>
          <HeroBg>
            <BgAnimation/>
          </HeroBg>
          <HeroInnerContainer>
            <HeroLeftContainer>
              <Title> Hi, I am <br/>{Bio.name}</Title>
              <TextLogo> I am a 
                <Span>
                    <Typewriter
                      options={{
                        strings: Bio.roles,
                        autoStart: true,
                        loop: true,
                      }}
                    />
                </Span>
              </TextLogo>
              <SubTitles> {Bio.description}  </SubTitles>
              <SocialMediaIcons>
                <SocialMediaIcon href={Bio.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <GitHub />
                </SocialMediaIcon>
                <SocialMediaIcon href={Bio.email} aria-label="Email">
                  <Mail />
                </SocialMediaIcon>
                <SocialMediaIcon href={Bio.X} target="_blank" rel="noreferrer" aria-label="X">
                  <Twitter />
                </SocialMediaIcon>
                <SocialMediaIcon href={Bio.insta} target="_blank" rel="noreferrer" aria-label="Instagram">
                  <Instagram />
                </SocialMediaIcon>
              </SocialMediaIcons>
              <ResumeButton href={Bio.resume || Bio.github} target="_blank" rel="noreferrer">
                View My Work
              </ResumeButton>
            </HeroLeftContainer>
            <HeroRightContainer>
               <Image src={Img} alt="profile pic"/>
            </HeroRightContainer>
          </HeroInnerContainer>
        </HeroContainer>
      </div>
    )
}

export default HeroSec
