import React from 'react';
import { User, AppView, PostFilter } from '../../types';

interface Props {
    user: User | null;
    onNavigate: (view: AppView, filter?: PostFilter) => void;
    onLogout: () => void;
}

export const CafeNavbar: React.FC<Props> = ({ user, onNavigate, onLogout }) => {
    return (
        <div className="w-full">
            {/* Top Global Bar */}
            <div className="bg-white border-b border-gray-200 h-9 flex items-center justify-between px-6 text-[11px] text-gray-500">
                <div className="flex space-x-3 items-center">
                    <span
                        className="font-black text-[#03C75A] text-xs cursor-pointer tracking-tight"
                        onClick={() => onNavigate(AppView.LIST, 'OFFER')}
                    >
                        동업 파트너
                    </span>
                </div>
                <div className="flex space-x-3 items-center">
                    {user ? (
                        <>
                            <span className="font-bold text-gray-700">
                                {user.name} {user.role === 'OWNER' ? '사장님' : '파트너'}
                                {user.isSubscribed &&
                                    <span className="ml-1 text-[9px] bg-[#03C75A] text-white px-1 rounded-sm uppercase">Member</span>
                                }
                            </span>
                            <span className="text-gray-300">|</span>
                            <button onClick={onLogout} className="hover:underline text-gray-600">로그아웃</button>
                        </>
                    ) : (
                        <>
                            <button
                                onClick={() => onNavigate(AppView.LOGIN)}
                                className="font-bold text-gray-800 hover:underline"
                            >
                                로그인
                            </button>
                            <span className="text-gray-300">|</span>
                            <button
                                onClick={() => onNavigate(AppView.LOGIN)}
                                className="hover:underline"
                            >
                                회원가입
                            </button>
                        </>
                    )}
                </div>
            </div>

            {/* Cafe Header Background */}
            <div className="bg-[#03C75A] py-8 md:py-10 shadow-sm border-b border-white/10">
                <div className="max-w-[1080px] mx-auto px-4 flex justify-between items-end">
                    <div className="flex items-center space-x-4">
                        <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center text-white font-black shadow-inner border border-white/10 select-none">
                            <div className="flex items-center justify-center space-x-0.5 tracking-tighter">
                                <span className="text-xl">동</span>
                                <span className="text-xl">UP</span>
                            </div>
                        </div>
                        <div>
                            <h1
                                onClick={() => onNavigate(AppView.LIST, 'OFFER')}
                                className="text-white text-2xl md:text-3xl font-black cursor-pointer hover:opacity-95 tracking-tighter"
                            >
                                동업 파트너
                            </h1>
                            <div className="mt-2 text-green-50 max-w-xl">
                                <p className="text-xs md:text-sm font-medium leading-relaxed opacity-90">
                                    실명제 기반의 안전한 지분 공유 매칭 플랫폼입니다. <br />
                                    월급 대신 지분을 나누며 함께 성장할 파트너를 만나보세요.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
