export default function ToTop() {
    return <button
        onClick={() => {
            document.getElementById('top')?.scrollIntoView();
        }}
        className="to-top button"
        title="Navigate to top"
        aria-label="Navigate to top">↑</button>;
};