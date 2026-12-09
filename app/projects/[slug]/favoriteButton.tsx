
"use client";

import { useState } from "react";

export default function FavoriteButton() {
    const [isFavorite, setIsFavorite] = useState(0);

    const toggleFavorite = () => {
        setIsFavorite((prev) => (prev === 0 ? 1 : 0));
    };

    const getFavoriteText = () => {
        return isFavorite === 1
            ? "Favorited"
            : "Add to Favorites";
    };

    return (
        <button
            onClick={toggleFavorite}
            className={`px-4 py-2 rounded-md ${
                isFavorite === 1
                    ? "bg-red-500 text-white"
                    : "bg-gray-200 text-gray-800"
            }`}
        >
            {getFavoriteText()}
        </button>
    );
}

