import React, {memo} from "react";

// Styles
const STYLE_BUTTON = `
py-3
px-6
bg-primary/20
select-none

border border-outline-variant/10 rounded-full shadow-xl

text-on-primary-container font-bold

transition-all duration-300 ease-in-out
hover:bg-primary/30
active:scale-[0.98]
disabled:opacity-50
disabled:cursor-not-allowed
`;

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    text: string;
}

const Button = memo(({className = '', text, ...props}: ButtonProps) => {
    return (
        <button
            className={`${STYLE_BUTTON.trim()} ${className}`}
            {...props}
        >
            {text}
        </button>
    );
});

Button.displayName = 'Button';

export default Button;
