import inProgress from '../../assets/data/in-progress.json';


export default function InProgress() {
    const items = inProgress.data.map(item =>
        <li key={item.name}>
            <span className="list-item-spacer">
                <strong>{item.name}.</strong>{item.description && ' ' + item.description}
            </span>
        </li>
    );

    return (
        <section id="in-progress">
            <h2>{inProgress.sectionName}</h2>
            <p style={{ fontSize: '1rem' }}>
                Current areas of focus.
            </p>
            <ol>
                {items}
            </ol>
        </section>
    );
}