import React from 'react';

const Header = () => {
    return (
        <div className="navbar bg-[#F55A5A] justify-center shadow-sm h-[20px]">
            <div className="flex items-center gap-1.5">
                <img src="/public/Globe.png" alt="Logo" className="h-5 w-5" />
                <span className="text-white text-lg font-medium font-[Inter]">my travel journal.</span>
            </div>
        </div>
    );
};

export default Header;