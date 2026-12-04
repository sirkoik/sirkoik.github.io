import achievements from '../../assets/data/achievements.json';

// The codewars snippet is treated as a special case in the loop

export default function Achievements() {
    const codewarsSnippet = (
        <>
            Codewars:
            <a
                target="_blank"
                rel="noopener"
                href="https://www.codewars.com/users/sirkoik"
                title="Codewars badge"
                aria-label="Codewars badge"
            >
                <img
                    className="codewars-icon"
                    src="https://www.codewars.com/users/sirkoik/badges/micro"
                    alt="Codewars badge"
                />
            </a>
        </>
    );


    const items = achievements.data.map((item, index) => {
        const linkSnippet = (<><a href={item.url} target="_blank" rel="noopener"
        >{item.name}</a> {item.description}</>);

        return (
            <li key={item.name + index}>
                <span className='list-item-spacer'>
                    {item.name !== 'Codewars' ?
                        linkSnippet :
                        codewarsSnippet
                    }
                </span>
            </li>
        )
    });

    return (
        <section id="achievements">
            <h2>{achievements.sectionName}</h2>
            <div className="project-container">
                <ol>
                    {items}
                </ol>
            </div>
        </section>
    )
}