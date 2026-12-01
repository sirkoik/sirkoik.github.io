import classes from '../../assets/data/class-projects.json';

export default function Classes() {
    const items = classes.data.map(item => <li key={item.name}>
        <span className="list-item-spacer">
            <strong>{item.name}</strong>{' '}
            <ol>
                {item.projects.map(project => <li key={project.name}>
                    <span className="list-item-spacer">
                        <a target="_blank" href={project.url} rel="noopener">{project.name}</a>{' '}
                        {project.description}
                    </span>
                </li>
                )}
            </ol>
        </span>
    </li>);

    return (
        <section id="class-projects">
            <h2>{classes.sectionName}</h2>
            <p>
                Classes that I have taken. Links to completion certificates are in
                green.
            </p>
            <ol>
                {items}
            </ol>
        </section>
    );
}