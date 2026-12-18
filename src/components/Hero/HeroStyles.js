import styled from 'styled-components'
import { SectionText, SectionTitle } from '../../styles/GlobalComponents'

export const LeftSection = styled.div`
  width: 100%;

  @media only screen and (max-width: 1150px) {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    margin: 0 auto;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    width: 100%;
  }
`;

export const TypedContainer = styled.span`
  font-weight: 800;
  /* slightly smaller than the name so the longest role ("Full-Stack
     Engineer") stays clear of the profile photo on desktop */
  font-size: 0.9em;
  max-width: 100%;
  background: ${props => props.theme.colors.accentTextGradient};
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradientShift 4s ease-in-out infinite;
  display: grid;
  grid-template-columns: 1fr;
  grid-template-rows: 1fr;
  min-height: 1.2em;
  
  > * {
    grid-column: 1;
    grid-row: 1;
  }
  
  &::before {
    content: "Full-Stack Engineer_";
    grid-column: 1;
    grid-row: 1;
    visibility: hidden;
    font-weight: 800;
    white-space: nowrap;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 0.78em;

    &::before {
      white-space: normal;
    }
  }
  
  .typed-cursor {
    -webkit-text-fill-color: ${props => props.theme.colors.accent};
    font-weight: 100;
    animation: blink 1s infinite;
  }
  
  @keyframes gradientShift {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }

  @keyframes blink {
    0%, 50% { opacity: 1; }
    51%, 100% { opacity: 0; }
  }
`;


// Kept narrower than the hero's grid column so the copy never runs
// underneath the profile photo on desktop.
export const HeroText = styled(SectionText)`
  max-width: 540px;

  @media ${(props) => props.theme.breakpoints.lg} {
    max-width: 800px;
  }

  @media only screen and (max-width: 1150px) {
    margin-left: auto;
    margin-right: auto;
  }
`;

export const Availability = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 1rem;
  margin-top: 4.8rem;
  padding: 0.7rem 1.6rem 0.7rem 1.3rem;
  border-radius: 999px;
  font-size: 1.4rem;
  font-weight: 500;
  letter-spacing: 0.3px;
  color: ${(props) => props.theme.colors.textMuted};
  background: ${(props) => props.theme.colors.chipBg};
  border: 1px solid ${(props) => props.theme.colors.chipBorder};
  backdrop-filter: blur(6px);

  &::before {
    content: "";
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${(props) => props.theme.colors.success};
    box-shadow: 0 0 0 0 ${(props) => props.theme.colors.success};
    animation: availabilityPulse 2s ease-out infinite;
  }

  @keyframes availabilityPulse {
    0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.55); }
    70% { box-shadow: 0 0 0 8px rgba(34, 197, 94, 0); }
    100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
  }

  @media (prefers-reduced-motion: reduce) {
    &::before { animation: none; }
  }

  @media only screen and (max-width: 1150px) {
    margin-top: 2.4rem;
  }

  @media ${(props) => props.theme.breakpoints.md} {
    margin-top: 2rem;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    margin-top: 1.6rem;
    font-size: 1.2rem;
  }
`;

// The availability pill sits above the name, so the title drops the large
// top padding it normally uses as the first element of the page.
export const HeroTitle = styled(SectionTitle)`
  && {
    padding-top: 2rem;
    /* rendered as the page's <h1>: drop normalize's default h1 margin */
    margin-top: 0;
    width: 100%;
    max-width: 100%;
  }

  @media only screen and (max-width: 1150px) {
    margin-left: auto;
    margin-right: auto;
  }
`;

export const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.2rem;
  margin-bottom: 7.2rem;

  a {
    margin-bottom: 0;
  }

  @media only screen and (max-width: 1150px) {
    justify-content: center;
  }

  @media ${(props) => props.theme.breakpoints.md} {
    margin-bottom: 4.8rem;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    width: 100%;
    flex-direction: column;
    margin-bottom: 3.2rem;
  }
`;

export const GhostButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 180px;
  height: 64px;
  padding: 0 2.4rem;
  border-radius: 50px;
  font-size: 2rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.primary1};
  border: 1px solid ${(props) => props.theme.colors.chipBorder};
  background: ${(props) => props.theme.colors.chipBg};
  backdrop-filter: blur(8px);
  transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: ${(props) => props.theme.colors.accent};
    box-shadow: 0 0 24px ${(props) => props.theme.colors.accentGlow};
    transform: translateY(-2px);
  }

  @media ${(props) => props.theme.breakpoints.md} {
    min-width: 150px;
    height: 48px;
    font-size: 1.6rem;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    width: 100%;
    height: 44px;
    font-size: 1.5rem;
  }
`;

// Text for screen readers and crawlers that is not painted on screen.
export const VisuallyHidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;
