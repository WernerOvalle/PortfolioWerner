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

// The blob keeps the original photo proportions (840 x 788).
const PHOTO_W = 420;
const PHOTO_H = 394;
const PHOTO_LEFT = 120;
const PHOTO_TOP = 20;
const ORBIT = 540;

export const PhotoWrap = styled(motion.div)`
  position: absolute;
  left: ${PHOTO_LEFT}px;
  top: ${PHOTO_TOP}px;
  z-index: 10;
  width: ${PHOTO_W}px;
  height: ${PHOTO_H}px;
  filter: drop-shadow(0 0 16px ${(props) => props.theme.colors.accentGlow});

  img {
    position: relative;
    z-index: 1;
    width: 100%;
    height: 100%;
    object-fit: cover;
    /* the full selfie has the face on the right; keep it inside the blob */
    object-position: 72% 28%;
    clip-path: url(#profile-blob);
  }

  @media only screen and (max-width: 1150px) {
    position: relative;
    left: auto;
    top: auto;
    width: 220px;
    height: 206px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    width: 168px;
    height: 158px;
  }
`;

export const BlobRing = styled.svg`
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;

  path {
    fill: none;
    stroke: ${(props) => props.theme.colors.accent};
    stroke-width: 1.5;
  }
`;

export const BlobClip = styled.svg`
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
`;

export const Orbit = styled(motion.svg)`
  position: absolute;
  left: ${PHOTO_LEFT + PHOTO_W / 2 - ORBIT / 2}px;
  top: ${PHOTO_TOP + PHOTO_H / 2 - ORBIT / 2}px;
  width: ${ORBIT}px;
  height: ${ORBIT}px;
  pointer-events: none;

  @media only screen and (max-width: 1150px) {
    display: none;
  }
`;
