import skills from '../../assets/data/skills.json';

export default function Skills() {
    const items = skills.data.map(item =>
        <li key={item.name}>
            <span className="list-item-spacer">
                <strong>{item.name}.</strong>{' '}
                {
                    // item.skills.map(skill => {
                    //     return skill;
                    // })
                    item.skills.join(', ')
                }
            </span>
        </li>
    );

    return (
        <section id="skills">
            <h2>{skills.sectionName}</h2>
            <p>
                A list of my skills. My{' '}
                <a
                    href="https://sirkoik.github.io/CurriculumVitae"
                    target="_blank"
                    rel="noopener"
                >résumé</a
                >{' '}
                has a more comprehensive list.
            </p>
            <ol>
                {items}
            </ol>
        </section>
    );
}