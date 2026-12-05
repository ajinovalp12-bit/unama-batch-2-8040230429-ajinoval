function CustomButton({ children, className = '', ...restProps }) {
    return (
        <button
            className={`custom-button ${className}`}
            {...restProps}
        >
            {children}
        </button>
    );
}

export default CustomButton;