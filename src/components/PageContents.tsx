/* bringing in the old structure of the main page for now */

import '../assets/styles/portfolio.css';
import Header from './Header';
import Portfolio from './portfolio/Portfolio';
import Certifications from './portfolio/Certifications';
import InProgress from './portfolio/InProgress';
import Skills from './portfolio/Skills';
import Blog from './portfolio/Blog';
import Classes from './portfolio/Classes';
import ClassProjects from './portfolio/ClassProjects';
import Achievements from './portfolio/Achievements';

interface PageContentsProps {
    foregroundToggleFunction: () => void,
    foregroundIsRendered: boolean
}

export default function PageContents(props: PageContentsProps) {
    const sections = [
        <Portfolio />,
        <Certifications />,
        <InProgress />,
        <Skills />,
        <Blog />,
        <Classes />,
        <ClassProjects />,
        <Achievements />
    ];

    return (
        <>
            <div>
                <a id="top"></a>

                <main style={{ paddingBottom: '1rem', display: props.foregroundIsRendered? '' : 'none' }}>
                    <Header />

                    <div className="content first-content">
                        <p><span>Hi, I'm Alex. Below, you can find my portfolio, certifications, what I'm working on right now, classes, achievements, blog posts, and more.</span></p>
                    </div>

                    {sections.map((section, index) => <div className="content" key={'section' + index}>{section}</div>)}
                </main>


                <div style={{ textAlign: 'center', margin: '0 auto' }}>
                    <button className="button" onClick={props.foregroundToggleFunction} style={{ fontSize: '1.5rem', fontFamily: 'VT323', cursor: 'pointer' }}>Toggle the foreground</button>
                </div>
            </div>
        </>
    )
}