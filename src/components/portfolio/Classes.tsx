import classes from '../../assets/data/classes.json';

export default function Classes() {
    const items = classes.data.map(item => {
        const rel = item.rel? 'noopener' : '';

        return (<li key={item.name}>
            <span className="list-item-spacer">
                <strong>{item.name}</strong>{' '}
                <a target="_blank" href={item.url} rel={rel}>{item.provider}, {item.date}</a>. {item.description}
            </span>
        </li>)
    }
    );

    return (
        <section id="classes">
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