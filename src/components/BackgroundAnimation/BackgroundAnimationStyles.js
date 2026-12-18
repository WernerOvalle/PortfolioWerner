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

// The original hero draws the photo in a 420px square, which is a little
// taller than the file's 840×788 size. Keep that square so the blob matches
// the original proportions.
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
  height: ${PHOTO}px;

  img {
    display: block;
    width: 100%;
    height: 100%;
  }

  @media only screen and (max-width: 1150px) {
    position: relative;
    left: auto;
    top: auto;
    width: 220px;
    height: 220px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    width: 168px;
    height: 168px;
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
