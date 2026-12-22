import React from "react";
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import { HiMail } from "react-icons/hi";
import { SiUdemy } from "react-icons/si";
import { SocialIcons } from "../Header/HeaderStyles";
import {
  CompanyContainer,
  CopyrightBar,
  CopyrightText,
  FooterWrapper,
  LinkColumn,
  LinkItem,
  LinkList,
  LinkTitle,
  Slogan,
  SocialContainer,
  SocialIconsContainer,
  ContactEyebrow,
  ContactTitle,
} from "./FooterStyles";

const Footer = () => {
  return (
    <FooterWrapper id="contact">
      <ContactEyebrow>05 — Contact</ContactEyebrow>
      <ContactTitle>Contact</ContactTitle>
      <LinkList>
        <LinkColumn>
          <LinkTitle>
            <HiMail /> Email
          </LinkTitle>
          <LinkItem href="mailto:wovalle@protonmail.com">
            wovalle@protonmail.com
          </LinkItem>
        </LinkColumn>
        <LinkColumn>
          <LinkTitle>
            <AiFillLinkedin /> LinkedIn
          </LinkTitle>
          <LinkItem
            href="https://www.linkedin.com/in/werner-ovalle/"
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin.com/in/werner-ovalle
          </LinkItem>
        </LinkColumn>
      </LinkList>
      <SocialIconsContainer>
        <CompanyContainer>
          <Slogan>Open to remote opportunities — let&apos;s talk.</Slogan>
        </CompanyContainer>
        <SocialContainer>
          <SocialIcons href="https://github.com/WernerOvalle" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <AiFillGithub size="3rem" />
          </SocialIcons>
          <SocialIcons href="https://www.linkedin.com/in/werner-ovalle/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <AiFillLinkedin size="3rem" />
          </SocialIcons>
          <SocialIcons href="https://www.udemy.com/user/werner-ovalle/" target="_blank" rel="noopener noreferrer" aria-label="Udemy">
            <SiUdemy size="3rem" />
          </SocialIcons>
        </SocialContainer>
      </SocialIconsContainer>
      <CopyrightBar>
        <CopyrightText>© {new Date().getFullYear()} Werner Ovalle</CopyrightText>
      </CopyrightBar>
    </FooterWrapper>
  );
};

export default Footer;
