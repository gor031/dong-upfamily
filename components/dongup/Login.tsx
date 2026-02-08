import React, { useState } from 'react';
import { UserRole } from '../../types';

interface Props {
    onNext: (userData: any) => void;
}

export const Login: React.FC<Props> = ({ onNext }) => {
    const [mode, setMode] = useState<'LOGIN' | 'SIGNUP_ROLE' | 'SIGNUP_FORM' | 'PAYMENT'>('LOGIN');
    const [role, setRole] = useState<UserRole>('OWNER');

    // 로그인/회원가입 데이터
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [shopName, setShopName] = useState('');
    const [businessNumber, setBusinessNumber] = useState('');
    const [specialty, setSpecialty] = useState('');
    const [experience, setExperience] = useState('');

    const handleLoginSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // 관리자 아이디: admin, 비번: 1234 (UI에는 표시하지 않음)
        if (email === 'admin' && password === '1234') {
            onNext({
                name: '관리자',
                email: 'admin@dongup.com',
                role: 'OWNER',
                phone: '010-1234-5678',
                address: '서울시 강남구 역삼동',
                isVerified: true,
                isSubscribed: true,
                agreedToTerms: true,
                shopName: '(주)동업파트너',
                businessNumber: '123-45-67890',
                isAdmin: true
            });
            return;
        }
        alert("아이디 또는 비밀번호가 올바르지 않습니다.");
    };

    const handleSignupSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !phone || !email || !password) {
            alert("필수 항목을 모두 입력해주세요.");
            return;
        }
        setMode('PAYMENT');
    };

    const handleFinalPayment = () => {
        const userData = {
            name, email, role, phone, address,
            isVerified: true,
            isSubscribed: true,
            agreedToTerms: true,
            ...(role === 'OWNER' ? { shopName, businessNumber } : { specialty, experience })
        };
        alert("결제가 완료되었습니다. 동업 파트너 서비스를 시작합니다!");
        onNext(userData);
    };

    if (mode === 'LOGIN') {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#f5f6f8] p-4">
                <div className="w-full max-w-[460px]">
                    <div className="text-center mb-10">
                        <div className="w-20 h-20 bg-[#03C75A] rounded-2xl mx-auto flex items-center justify-center text-white font-black shadow-lg mb-4 select-none">
                            <span className="text-3xl">동UP</span>
                        </div>
                        <h1 className="text-xl font-bold text-gray-800">동업 파트너 로그인</h1>
                    </div>
                    <form onSubmit={handleLoginSubmit} className="bg-white border border-gray-200 p-8 rounded shadow-sm space-y-4">
                        <input
                            type="text"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="아이디"
                            className="w-full border border-gray-300 p-3 rounded text-sm focus:border-[#03C75A] outline-none"
                            required
                        />
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="비밀번호"
                            className="w-full border border-gray-300 p-3 rounded text-sm focus:border-[#03C75A] outline-none"
                            required
                        />
                        <button type="submit" className="w-full bg-[#03C75A] text-white py-3.5 rounded font-bold hover:bg-[#02b350] transition">로그인</button>
                    </form>
                    <div className="mt-6 text-center">
                        <button onClick={() => setMode('SIGNUP_ROLE')} className="text-sm font-bold text-gray-600 border border-gray-300 bg-white px-10 py-3 rounded hover:bg-gray-50 transition">회원가입</button>
                    </div>
                </div>
            </div>
        );
    }

    if (mode === 'PAYMENT') {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#f5f6f8] p-4">
                <div className="w-full max-w-[500px] bg-white border border-gray-200 p-8 rounded shadow-lg text-center">
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">프리미엄 멤버십 결제</h2>
                    <p className="text-sm text-gray-500 mb-8">모든 동업 정보를 열람하기 위해 결제가 필요합니다.</p>
                    <div className="bg-gray-50 p-6 rounded-lg mb-8">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-gray-600">이용 금액</span>
                            <span className="text-xl font-black text-[#03C75A]">월 20,000원</span>
                        </div>
                        <p className="text-[11px] text-left text-gray-400 border-t border-gray-200 pt-3">
                            * 실명 인증 비용 및 서버 유지비가 포함되어 있습니다.<br />
                            * 결제 즉시 사장님 구인 및 파트너 구직 정보 조회가 가능합니다.
                        </p>
                    </div>
                    <button onClick={handleFinalPayment} className="w-full bg-[#03C75A] text-white py-4 rounded font-bold text-lg hover:bg-[#02b350] transition shadow-md">
                        20,000원 결제하기 (네이버페이/카드)
                    </button>
                    <button onClick={() => setMode('SIGNUP_FORM')} className="mt-4 text-xs text-gray-400 hover:underline">이전 단계로</button>
                </div>
            </div>
        );
    }

    if (mode === 'SIGNUP_ROLE') {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#f5f6f8] p-4">
                <div className="w-full max-w-[500px] text-center">
                    <h2 className="text-2xl font-bold text-gray-800 mb-8">가입 유형을 선택하세요</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <button onClick={() => { setRole('OWNER'); setMode('SIGNUP_FORM'); }} className="bg-white border-2 border-gray-100 hover:border-[#03C75A] p-10 rounded-xl shadow-sm transition-all group">
                            <div className="text-5xl mb-4">👨‍🍳</div>
                            <div className="font-bold text-lg group-hover:text-[#03C75A]">사장님 가입</div>
                        </button>
                        <button onClick={() => { setRole('PARTNER'); setMode('SIGNUP_FORM'); }} className="bg-white border-2 border-gray-100 hover:border-[#03C75A] p-10 rounded-xl shadow-sm transition-all group">
                            <div className="text-5xl mb-4">🤝</div>
                            <div className="font-bold text-lg group-hover:text-[#03C75A]">파트너 가입</div>
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#f5f6f8] p-4 py-12">
            <div className="w-full max-w-[500px]">
                <div className="bg-white border border-gray-200 p-8 rounded shadow-sm">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">{role === 'OWNER' ? '사장님 정보 입력' : '파트너 정보 입력'}</h2>
                    <form onSubmit={handleSignupSubmit} className="space-y-4">
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="실명 *" className="w-full border border-gray-300 p-2.5 rounded text-sm outline-none focus:border-[#03C75A]" required />
                        <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="연락처 *" className="w-full border border-gray-300 p-2.5 rounded text-sm outline-none focus:border-[#03C75A]" required />
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="이메일 (아이디) *" className="w-full border border-gray-300 p-2.5 rounded text-sm outline-none focus:border-[#03C75A]" required />
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="비밀번호 *" className="w-full border border-gray-300 p-2.5 rounded text-sm outline-none focus:border-[#03C75A]" required />
                        {role === 'OWNER' ? (
                            <>
                                <input type="text" value={shopName} onChange={(e) => setShopName(e.target.value)} placeholder="상호명 *" className="w-full border border-gray-300 p-2.5 rounded text-sm outline-none focus:border-[#03C75A]" required />
                                <input type="text" value={businessNumber} onChange={(e) => setBusinessNumber(e.target.value)} placeholder="사업자 번호 (10자리) *" className="w-full border border-gray-300 p-2.5 rounded text-sm outline-none focus:border-[#03C75A]" required />
                            </>
                        ) : (
                            <>
                                <input type="text" value={specialty} onChange={(e) => setSpecialty(e.target.value)} placeholder="전문 분야 (일식 조리 등)" className="w-full border border-gray-300 p-2.5 rounded text-sm outline-none focus:border-[#03C75A]" />
                                <textarea value={experience} onChange={(e) => setExperience(e.target.value)} placeholder="주요 경력 사항" className="w-full border border-gray-300 p-2.5 rounded text-sm h-20 resize-none outline-none focus:border-[#03C75A]"></textarea>
                            </>
                        )}
                        <button type="submit" className="w-full bg-[#03C75A] text-white py-4 rounded font-bold hover:bg-[#02b350] transition mt-4">정보 입력 완료 (다음: 결제)</button>
                    </form>
                </div>
            </div>
        </div>
    );
};
