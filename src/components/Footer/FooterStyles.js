import styled from "styled-components"

export const FooterWrapper = styled.section`
	width: calc(100vw - 96px);
  max-width: 1040px;
  padding: 1.2rem 48px 40px;
  margin: 1rem auto;
  box-sizing: content-box;


  @media ${props => props.theme.breakpoints.sm} {
    padding: 2.4rem 16px 48px;
    width: calc(100vw - 32px);
  }
`

export const LinkItem = styled.a`
	font-size: 18px;
	line-height: 30px;
	color: ${props => props.theme.colors.textMuted};
	margin-bottom: 16px;
	transition: .3s ease;
	position: relative;
	left: 0;
	overflow-wrap: anywhere;

	&:hover {
		color: ${props => props.theme.colors.primary1};
		left: 6px;
	}

	@media ${props => props.theme.breakpoints.md} {
		font-size: 16px;
		line-height: 28px;
		display: flex;
	}

	@media ${props => props.theme.breakpoints.sm} {
		font-size: 15px;
		line-height: 22px;
		margin-bottom: 8px;
		display: flex;
		align-items: center;
	}
`

export const SocialIconsContainer = styled.div`
max-width: 1040px;
display: flex;
justify-content: space-between;

@media ${props => props.theme.breakpoints.md}{
  display: flex;
  justify-content: space-between;
}

@media ${props => props.theme.breakpoints.sm}{
  display: flex;
	width: 100%;
  flex-direction: column;
}
`

export const CompanyContainer = styled.div`
  display: flex;
	align-items:baseline;
	flex-wrap: wrap;
	margin-right: auto;
	

	@media ${props => props.theme.breakpoints.md}{
		flex-direction: column;
		align-items: baseline;
	}

	@media ${props => props.theme.breakpoints.sm}{
		display: flex;
		flex-direction: column;
		margin: 0 0 32px;
		align-items: center;
	}
`


export const Slogan = styled.p`
	color: ${props => props.theme.colors.textSubtle};
	min-width: 280px;
	letter-spacing: 0.02em;
	font-size: 18px;
	line-height: 30px;
	padding: 1rem;

	@media ${props => props.theme.breakpoints.md}{
		font-size: 16px;
		line-height: 28px;
	}

	@media ${props => props.theme.breakpoints.sm}{
		line-height: 22px;
		font-size: 14px;
		min-width: 100px;
	}
`

export const SocialContainer = styled.div`
	display: flex;
  align-items: center;

	@media ${props => props.theme.breakpoints.md}{
		justify-content: center;
		padding-right: 16px;
		flex-wrap: wrap;
	}
`


export const ContactEyebrow = styled.span`
  display: block;
  margin-bottom: 1rem;
  font-size: 1.4rem;
  font-weight: 600;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: ${props => props.theme.colors.accent};
`

export const ContactTitle = styled.h2`
  margin: 0 0 1.6rem;
  font-size: 4.2rem;
  font-weight: 800;
  line-height: 1.1;
  background: ${props => props.theme.colors.titleGradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media ${props => props.theme.breakpoints.sm} {
    font-size: 3.2rem;
  }
`

export const LinkList = styled.ul`
	border-top: 1px solid ${props => props.theme.colors.borderSubtle};
  display: grid;
	grid-template-columns: repeat(2, minmax(0, 300px));
	gap: 40px;
  padding: 28px 0 28px;

	@media ${props => props.theme.breakpoints.lg} {
		padding: 32px 0 16px;
	}

	/* stacked on tablet/mobile: an e-mail address has no break points, so two
	   side-by-side columns overflow into each other on narrow screens */
	@media ${props => props.theme.breakpoints.md} {
		width: 100%;
		grid-template-columns: 1fr;
		padding: 32px 0 16px;
		gap: 12px;
	}
	@media ${props => props.theme.breakpoints.sm} {
		padding: 28px 4px 12px;
	}
`

export const LinkColumn = styled.div`
	display: flex;
	flex-direction: column;
	max-width: 300px;
	width: 100%;
	min-width: 0;
`
export const LinkTitle = styled.h4`
	font-style: normal;
	font-weight: 600;
	font-size: 12px;
	line-height: 24px;
	text-transform: uppercase;
	color: ${props => props.theme.colors.textFaint};
	margin-bottom: 16px;

	@media ${props => props.theme.breakpoints.sm} {
		font-size: 10px;
		line-height: 12px;
		margin-bottom: 8px;
	}
`

export const CopyrightBar = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;
	flex-wrap: wrap;
	gap: 0.35rem;
	padding: 1.25rem 0 0;
	margin-top: 1.5rem;
	border-top: 1px solid ${props => props.theme.colors.borderSubtle};
	font-size: 13px;
	letter-spacing: 0.02em;
	color: ${props => props.theme.colors.textMuted};
	text-align: center;

	@media ${props => props.theme.breakpoints.sm} {
		font-size: 11px;
		padding: 1rem 0 0;
		margin-top: 1rem;
	}
`

export const CopyrightText = styled.span`
	opacity: 0.9;
`

export const CopyrightDivider = styled.span`
	opacity: 0.5;
	user-select: none;
`

export const TechBadge = styled.span`
	color: ${props => props.$netlify ? '#00c7b7' : props.theme.colors.primary1};
	font-weight: ${props => props.$netlify ? '600' : '500'};
	opacity: 0.95;
	display: inline-flex;
	align-items: center;
	gap: 0.3rem;
	${props => props.$netlify && `
		background: rgba(0, 199, 183, 0.12);
		border: 1px solid rgba(0, 199, 183, 0.25);
		border-radius: 6px;
		padding: 4px 10px;
		font-size: 12px;
	`}
`
