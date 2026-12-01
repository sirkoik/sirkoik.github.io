import headerLinks from '../assets/data/header-links.json';

import linkedInIcon from '../assets/images/icons/LinkedIn_Logo.svg';
import githubIcon from '../assets/images/icons/github.svg';
import pluralsightIcon from '../assets/images/icons/Pluralsight.svg';

import pdfImage from '../assets/images/icons/pdf.svg';
import { useStickyState } from '../hooks/stickyState';
import AudioName from './AudioName';
import type { CSSProperties } from 'react';

const resumeData = headerLinks.data.filter(item => item.type === 'resume')[0];
const socialData = headerLinks.data.filter(item => item.show === true && item.type === 'social');

const headerImages: Readonly<Record<string, string | undefined>> = {
    linkedInIcon,
    githubIcon,
    pluralsightIcon,
    pdfImage
};

const sectionLink: CSSProperties = {
    border: '0.1rem solid green',
    padding: '0.2rem 1rem 0.2rem 1rem',
    margin: '0.5rem 1rem 0 1rem',
    background: "wheat",
    boxShadow: "0.2rem 0.2rem darkgray"
}

export default function Header() {
    const { headerRef, sentinelRef } = useStickyState<HTMLElement>();

    return (
        <>
            <div style={headings} className="headings">
                <span style={heading} className="heading">Alexander Koik-Cestone</span><br />
                <span className="subheading">Appian and Microsoft Power Platform developer</span>
            </div>
            <div className="sticky-sentinel" aria-hidden="true" ref={sentinelRef}></div>
            <header className="sticky-header" ref={headerRef}>
                <section>
                    <div className="resume-and-sm-container">
                        <div className="resume-and-sm">
                            <div>
                                <a
                                    className="button big-button resume-button"
                                    target="_blank"
                                    href={resumeData.url}
                                    title={resumeData.title}
                                    aria-label={resumeData.ariaLabel}
                                >
                                    Résumé
                                    <img
                                        src={resumeData.image ? headerImages[resumeData.image] : undefined}
                                        width={resumeData?.imageDimensions?.width}
                                        height={resumeData?.imageDimensions?.height}
                                        alt="Resume icon"
                                    />
                                </a>
                            </div>
                            <div className="linkbar-separator"><div></div></div>
                            <div>
                                <ul className="social-media" aria-label="My social media profiles">
                                    {
                                        socialData.map(item => <li key={item.name}>
                                            <a
                                                className="sm"
                                                target={item.target}
                                                rel={item.rel}
                                                href={item.url}
                                                title={item.title}
                                                aria-label={item.ariaLabel}
                                            >
                                                <img
                                                    className="sm-image"
                                                    src={item.image ? headerImages[item.image] : undefined}
                                                    alt={item.name}
                                                />
                                            </a>
                                        </li>
                                        )
                                    }
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div style={sectionLinks} className="section-links">
                        <a href="#portfolio" style={sectionLink}>Portfolio</a>
                        <a href="#certifications" style={sectionLink}>Certs</a>
                        <a href="#skills" style={sectionLink}>Skills</a>
                        <a href="#in-progress" style={sectionLink}>In Progress</a>
                        <a href="#blog" style={sectionLink}>Blog</a>
                        {/* <AudioName type="compact" style={sectionLink} /> */}
                    </div> 
                </section>
            </header>
        </>
    );
};

const headings: CSSProperties = {
    fontFamily: 'Silkscreen',
    textAlign: 'center',
    // clear: 'none',
    // fontSize: '2em'
}

const heading: CSSProperties = {
    //   color: 'rgba(80, 206, 126,0.8)',
    //   color: 'rgba(49, 126, 79, 0.8)',
    color: 'green',
    textShadow: '0.1rem 0.1rem 0.1rem white',
    display: 'inline-block'
}

const sectionLinks: CSSProperties = {
    marginBottom: '2rem',
    justifyContent: 'center', 
    color: 'green', 
    // paddingTop: '1rem', 
    paddingBottom: '1rem', 
    display: 'flex', 
    flexWrap: 'wrap',
}

