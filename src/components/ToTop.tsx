import { useEffect, useState, type CSSProperties } from "react";

export default function ToTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const scrollContainer = document.querySelector('.pageContents');
        if (!scrollContainer) return;

        const handleScroll = () => setIsVisible(scrollContainer.scrollTop > 0);
        handleScroll();
        scrollContainer.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            scrollContainer.removeEventListener('scroll', handleScroll);
        }

    }, []);

    // smoothly scroll to the top.
    const handleClick = () => {
    	const scrollContainer = document.querySelector('.pageContents');
    	if (!scrollContainer) return;

	    scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
    }


    return <div 
	className={`floating-button-container${isVisible? '' : ' floating-button-container-hidden'}`} 	style={floatingButtonContainer}>
		<button 
            onClick={handleClick}
			className="button big-button" 
			style={floatingButton} 
			title="Navigate to top"
			aria-label="Navigate to top">↑</button>
	</div>;
};

const floatingButton: CSSProperties = {
    display: 'block',
    fontSize: '1.5rem',
    lineHeight: '1.5rem',
    width: '3rem',
    height: '3rem',
    textAlign: 'center',
    fontFamily: 'VT323'
};

const floatingButtonContainer: CSSProperties = {
    position: 'absolute',
    right: '3rem',
    bottom: '2rem'
};