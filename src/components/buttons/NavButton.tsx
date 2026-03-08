'use client';

import React, {memo, useCallback} from "react";
import {useRouter} from "next/navigation";
import Button from "@/components/buttons/Button";

interface NavButtonProps {
    text: string;
    path: string;
}

const NavButton = memo(({text, path}: NavButtonProps) => {
    const router = useRouter();

    // Handlers
    const handleClick = useCallback(() => {
        router.push(path);
    }, [router, path]);

    return (
        <Button
            type="button"
            onClick={handleClick}
            text={text}
        />
    );
});

NavButton.displayName = 'NavButton';

export default NavButton;
