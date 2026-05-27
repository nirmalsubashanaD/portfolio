import React from 'react'
import { Nav, NavLink, NavContainer, Span, NavLogo, NavItem, GitHubButton, ButtonContainer, MobileIcon, MobileMenu, MobileLink } from './NavBarStyled'
import { DiCssdeck } from "react-icons/di"
import { FaBars } from "react-icons/fa"
import { useTheme } from 'styled-components';
import { Bio } from '../../mydata/constant';

 
 const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const theme = useTheme()

   return (
     <Nav>
       <NavContainer>
       <NavLogo to='/'>
          <div style={{ display: "flex", alignItems: "center", color: "white", cursor: 'pointer' }}>
            <DiCssdeck size="3rem" /> <Span>Portfolio</Span>
          </div>
        </NavLogo>
        <MobileIcon>
          <FaBars onClick={() => {
            setIsOpen(!isOpen)
          }} />
        </MobileIcon>        
        <NavItem>
          <NavLink href="#about">Home</NavLink>
          <NavLink href="#skills">Skills</NavLink>
          <NavLink href="#projects">Projects</NavLink>
          <NavLink href="#education">Education</NavLink>
          <NavLink href="#contact">Contact</NavLink>

        </NavItem>
        <ButtonContainer>
          <GitHubButton href={Bio.github} target="_blank" rel="noreferrer">GitHub Profile</GitHubButton>
        </ButtonContainer>
        {
        isOpen && 
          <MobileMenu isOpen={isOpen}>
            <MobileLink href="#about" onClick={() => {
              setIsOpen(!isOpen)
            }}>About</MobileLink>
            <MobileLink href='#skills' onClick={() => {
              setIsOpen(!isOpen)
            }}>Skills</MobileLink>
            <MobileLink href='#projects' onClick={() => {
              setIsOpen(!isOpen)
            }}>Projects</MobileLink>
            <MobileLink href='#education' onClick={() => {
              setIsOpen(!isOpen)
            }}>Education</MobileLink>
            <MobileLink href='#contact' onClick={() => {
              setIsOpen(!isOpen)
            }}>Contact</MobileLink>
            <GitHubButton href={Bio.github} style={{padding: '10px 16px',background: `${theme.primary}`, color: 'white',width: 'max-content'}} target="_blank" rel="noreferrer">Github Profile</GitHubButton>
          </MobileMenu>
       } 
       </NavContainer>
     </Nav>
   )
 }
 
 export default Navbar
