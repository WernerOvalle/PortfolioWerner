import styled from 'styled-components';
import { motion } from 'framer-motion';

// Right-hand column of the hero: the profile photo with the orbiting lights
// behind it. Below 1150px the photo stacks above the copy so it stays visible
// on tablet and mobile.
export const HeroVisual = styled.div`
  position: relative;
  height: 100%;
  min-height: 460px;

  @media only screen and (max-width: 1150px) {
    order: -1;
    height: auto;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2.4rem 0 0.4rem;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 1.6rem 0 0;
  }
`;

const PHOTO = 420;
const PHOTO_LEFT = 120;
const PHOTO_TOP = 20;
const ORBIT = 540;

export const PhotoWrap = styled(motion.div)`
  position: absolute;
  left: ${PHOTO_LEFT}px;
  top: ${PHOTO_TOP}px;
  z-index: 10;
  width: ${PHOTO}px;
  border-radius: 50%;
  box-shadow:
    0 0 0 3px ${(props) => props.theme.colors.accent},
    0 0 0 10px ${(props) => props.theme.colors.accentSoft},
    0 0 42px ${(props) => props.theme.colors.accentGlow},
    0 24px 50px rgba(0, 0, 0, 0.35);

  img {
    width: 100%;
    height: auto;
    border-radius: 50%;
  }

  @media only screen and (max-width: 1150px) {
    position: relative;
    left: auto;
    top: auto;
    width: 220px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    width: 168px;
  }
`;

export const Orbit = styled(motion.svg)`
  position: absolute;
  left: ${PHOTO_LEFT + PHOTO / 2 - ORBIT / 2}px;
  top: ${PHOTO_TOP + PHOTO / 2 - ORBIT / 2}px;
  width: ${ORBIT}px;
  height: ${ORBIT}px;
  pointer-events: none;

  @media only screen and (max-width: 1150px) {
    display: none;
  }
`;
