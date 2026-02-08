import React, { useState } from 'react';
import { MainTab } from './types';

// 동업 파트너 앱 (원본 그대로)
import DongupApp from './components/dongup/DongupApp';

// 업패밀리 반찬 앱 (원본 그대로)
import BanchanApp from './components/banchan/BanchanApp';

const App: React.FC = () => {
    const [mainTab, setMainTab] = useState<MainTab>('dongup');

    return (
        <div className="font-sans">
            {/* 메인 탭 네비게이션 */}
            <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
                <div className="max-w-[1200px] mx-auto flex">
                    <button
                        onClick={() => setMainTab('dongup')}
                        className={`flex-1 py-4 text-center font-bold text-sm transition-all ${mainTab === 'dongup' ? 'text-[#03C75A] border-b-2 border-[#03C75A] bg-green-50' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}
                    >
                        🤝 동업 파트너
                    </button>
                    <button
                        onClick={() => setMainTab('banchan')}
                        className={`flex-1 py-4 text-center font-bold text-sm transition-all ${mainTab === 'banchan' ? 'text-orange-500 border-b-2 border-orange-500 bg-orange-50' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}
                    >
                        🍱 업패밀리 반찬
                    </button>
                </div>
            </div>

            {/* 탭 콘텐츠 - 원본 앱 그대로 사용 */}
            {mainTab === 'dongup' ? <DongupApp /> : <BanchanApp />}
        </div>
    );
};

export default App;
