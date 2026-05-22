import React, { createContext, useState, useContext } from 'react';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
    const [score, setScore] = useState(0);
    const [challenges, setChallenges] = useState([
        { id: 1, type: 'tap', title: 'Зробити 10 кліків', goal: 10, current: 0, completed: false },
        { id: 2, type: 'doubleTap', title: 'Подвійний клік 5 разів', goal: 5, current: 0, completed: false },
        { id: 3, type: 'longPress', title: 'Утримувати 3 секунди', goal: 1, current: 0, completed: false },
        { id: 4, type: 'drag', title: 'Перетягнути об\'єкт', goal: 1, current: 0, completed: false },
        { id: 5, type: 'swipeRight', title: 'Свайп вправо', goal: 1, current: 0, completed: false },
        { id: 6, type: 'swipeLeft', title: 'Свайп вліво', goal: 1, current: 0, completed: false },
        { id: 7, type: 'pinch', title: 'Змінити розмір (Pinch)', goal: 1, current: 0, completed: false },
        { id: 8, type: 'score100', title: 'Набрати 100 очок', goal: 100, current: 0, completed: false },
        { id: 9, type: 'custom', title: 'Власне: Потрійний тап', goal: 3, current: 0, completed: false },
    ]);
    const updateProgress = (type) => {
        setChallenges(prev => prev.map(ch => {
            if (ch.type === type && !ch.completed) {
                const newCurrent = ch.current + 1;
                return {
                    ...ch,
                    current: newCurrent,
                    completed: newCurrent >= ch.goal
                };
            }
            return ch;
        }));
    };

    return (
        <GameContext.Provider value={{ score, setScore, challenges, updateProgress }}>
            {children}
        </GameContext.Provider>
    );
};

export const useGame = () => useContext(GameContext);