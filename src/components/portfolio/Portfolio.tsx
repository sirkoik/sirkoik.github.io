import portfolio from '../../assets/data/portfolio.json';

import reactJsIcon from '../../assets/images/icons/technologies/reactjs.svg';
import javascriptIcon from '../../assets/images/icons/technologies/javascript.svg';
import html5Icon from '../../assets/images/icons/technologies/html5.svg';
import css3Icon from '../../assets/images/icons/technologies/css3.svg';
import threeJsIcon from '../../assets/images/icons/technologies/threejs.png';
import babelIcon from '../../assets/images/icons/technologies/babel.png';

const techImages:Readonly<Record<string, string|undefined>> = {
    "ReactJS": reactJsIcon,
    "JavaScript": javascriptIcon,
    "HTML5": html5Icon,
    "CSS3": css3Icon,
    "ThreeJS": threeJsIcon,
    "Babel": babelIcon
};

export default function Portfolio() {
    const items = portfolio.data.map((item, index) => {
        return (
            <li key={item.name+index}>
                <span className='list-item-spacer'>
                    <a href={item.url} target="_blank" rel="noopener"
                    >{item.name}</a> {item.description}

                    {item.technologies.map((tech) => {
                        if (tech === null) return null;
                        const techSrc = techImages[tech];

                        if (techSrc === null) return null;

                        return (
                            <img
                                key={tech}
                                onClick={() => alert('Technology type: ' + tech)}
                                className="tech-image"
                                src={techSrc}
                                alt={tech}
                                title={tech}
                            />
                        )
                    })}
                    {item.skills && <ol>
                        {
                            item.skills.map((skill, index) => {
                                return (
                                    <li key={skill+index}>
                                        <span className="list-item-spacer"
                                        >{skill}</span>
                                    </li>
                                )
                            })
                        }
                    </ol>}
                </span>
            </li>
        )
    });

    return (
        <section id="portfolio">
            <h2>{portfolio.sectionName}</h2>
            <div className="project-container">
                <ol>
                    {items}
                </ol>
            </div>
        </section>
    )
}