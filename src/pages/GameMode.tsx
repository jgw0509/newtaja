// 게임 모드 페이지

import { GameCanvas } from '../features/game';
import { usePetSystem } from '../features/pet';

export const GameMode = () => {
    const { pet } = usePetSystem();

    return (
        <div className="w-screen h-screen bg-gray-950 overflow-hidden">
            <GameCanvas
                petStage={pet.stage}
                petLevel={pet.level}
            />
        </div>
    );
};
