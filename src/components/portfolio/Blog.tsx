import blog from '../../assets/data/blog.json';
import webpackLogo from '../../assets/images/logos/webpack-logo-on-white-bg.png';

const blogImages: Readonly<Record<string, string | undefined>> = {
    webpackLogo
}

export default function Blog() {
    const blogArticles = blog.data.map(item =>
        <article key={item.name}>
            <span className="list-item-spacer">
                <h3>{item.name}: {item.date}</h3>
                <p>
                    {blogImages[item.image] && <img
                        style={{ width: '100%' }}
                        src={blogImages[item.image]}
                        alt="Blog image"
                    />}
                    {item.content}
                </p>
            </span>
        </article>
    );

    return (
        <section id="blog">
            <h2>{blog.sectionName}</h2>
            <p>Posts related to software development.</p>
            {blogArticles}
        </section>
    );
}