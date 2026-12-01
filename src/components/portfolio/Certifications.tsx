import certifications from '../../assets/data/certifications.json';

import securityBadge from '../../assets/images/badges/Security+-svg.svg';
import ociBadge from '../../assets/images/badges/OCI2024GAIOCP.png';
import microsoftAssociateBadge from '../../assets/images/badges/microsoft-certified-associate-badge.svg';
import appianSeniorDeveloperBadge from '../../assets/images/badges/Appian Credential Program_Certified Senior Developer.png';
import leanSigmaYellowBeltBadge from '../../assets/images/badges/lean-six-sigma-yellow-belt-certified.png';
import ccIsc2Badge from '../../assets/images/badges/cc-isc2.png';
import openedgBadge from '../../assets/images/badges/openedg-jse-40-01.png';

// badgeImages: a record with keyname, string url. url doesn't need to be defined.
const badgeImages:Readonly<Record<string, string | undefined>> = {
    securityBadge,
    ociBadge,
    microsoftAssociateBadge,
    appianSeniorDeveloperBadge,
    leanSigmaYellowBeltBadge,
    ccIsc2Badge,
    openedgBadge
};

export default function Certifications() {
    const items = certifications.data.map(item =>
        <li key={item.name}>
            <span className="list-item-spacer">
                <a
                    target="_blank"
                    rel="noopener"
                    href={item.url}
                >{item.name}</a
                >{' '}
                {item.date}
            </span>
        </li>
    );

    const badges = certifications.data.map(item => {
        if (item.badge === null || item.badge === undefined) return null;
        const srcUrl = badgeImages[item.badge];
        if (srcUrl === null) return null;

        return (<a
            key={item.name}
            target="_blank"
            rel="noopener"
            href={item.url}
        >
            <img src={srcUrl} alt={item.name} />
        </a>)

        }
    );

    return (
        <section id="certifications">
            <h2>{certifications.sectionName}</h2>
            <ol>
                {items}
            </ol>
            <div className="cert-badges">{badges}</div>
        </section>
    );
}