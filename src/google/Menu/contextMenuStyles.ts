const STYLE_ELEMENT_ID = 'react-geo-drawings-context-menu';

const css = `
.delete-menu {
    position: absolute;
    background: white;
    padding: 3px;
    color: #666;
    font-weight: bold;
    border: 1px solid #999;
    box-shadow: 1px 3px 3px rgba(0, 0, 0, 0.3);
    margin-top: -10px;
    margin-left: 10px;
}

.delete-menu-item {
    font-family: sans-serif;
    font-size: 14px;
    cursor: pointer;
}

.delete-menu .delete-menu-item:hover {
    background: #eee;
}
`;

// Injected at runtime so consumers don't have to import a separate stylesheet.
const injectContextMenuStyles = (): void => {
    if (typeof document === 'undefined' || document.getElementById(STYLE_ELEMENT_ID)) {
        return;
    }
    const style = document.createElement('style');
    style.id = STYLE_ELEMENT_ID;
    style.textContent = css;
    document.head.appendChild(style);
};

export default injectContextMenuStyles;
