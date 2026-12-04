import headerLinks from '../assets/data/header-links.json';

import '../assets/styles/interface.css';

import linkedInIcon from '../assets/images/icons/LinkedIn_Logo.svg';
import githubIcon from '../assets/images/icons/github.svg';
import pluralsightIcon from '../assets/images/icons/Pluralsight.svg';

import pdfImage from '../assets/images/icons/pdf.svg';
import { useStickyStatePolyfill } from '../hooks/scrollState-polyfills';

const resumeData = headerLinks.data.filter(item => item.type === 'resume')[0];
const socialData = headerLinks.data.filter(item => item.show === true && item.type === 'social');

const headerImages: Readonly<Record<string, string | undefined>> = {
    linkedInIcon,
    githubIcon,
    pluralsightIcon,
    pdfImage
};

export default function Header() {
    const { headerRef, sentinelRef } = useStickyStatePolyfill<HTMLElement>();

    return (
        <>
            <div className="headings header-title">
                <span className="heading">Alexander Koik-Cestone</span><br />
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
                    <div className="section-links">
                        <a href="#portfolio" className="button-retro-tan">Portfolio</a>
                        <a href="#certifications" className="button-retro-tan">Certs</a>
                        <a href="#in-progress" className="button-retro-tan">In Progress</a>
                        <a href="#skills" className="button-retro-tan">Skills</a>
                        <a href="#blog" className="button-retro-tan">Blog</a>
                        {/* <AudioName type="compact" className="button-retro-tan" /> */}
                    </div> 
                </section>
            </header>
        </>
    );
};

