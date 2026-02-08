import React, { useState } from 'react';
import { Post } from '../../types';

interface Props {
    onCancel: () => void;
    onSubmit: (postData: any) => void;
    authorName: string;
    userRole: 'OWNER' | 'PARTNER';
    initialPost?: Post | null;
}

export const WritePost: React.FC<Props> = ({ onCancel, onSubmit, authorName, userRole, initialPost }) => {
    const isEdit = !!initialPost;
    const [category, setCategory] = useState(initialPost?.category || '음식점');
    const [location, setLocation] = useState(initialPost?.location || '');
    const [title, setTitle] = useState(initialPost?.title || '');
    const [content, setContent] = useState(initialPost?.content || '');
    const [deposit, setDeposit] = useState<number>(initialPost?.deposit || 0);
    const [rightsMoney, setRightsMoney] = useState<number>(initialPost?.rightsMoney || 0);
    const [salary, setSalary] = useState<number>(initialPost?.monthlySalary || 0);
    const [specialty, setSpecialty] = useState(initialPost?.specialty || '');
    const [experience, setExperience] = useState(initialPost?.experience || '');

    const calculateEquity = () => {
        if ((deposit + rightsMoney) === 0) return 0;
        return (salary / (deposit + rightsMoney)) * 100;
    };

    const handleFinalSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !content || !location) {
            alert("제목, 지역, 본문은 필수입니다.");
            return;
        }
        const baseData = { title, category, location, content, id: initialPost?.id };
        if (userRole === 'OWNER') {
            onSubmit({ ...baseData, type: 'OFFER', deposit, rightsMoney, monthlySalary: salary, equityOffered: calculateEquity() });
        } else {
            onSubmit({ ...baseData, type: 'SEEKING', specialty, experience });
        }
    };

    const accentColor = userRole === 'OWNER' ? '#03C75A' : '#2D87FF';

    return (
        <div className="w-full bg-white border border-gray-200 p-6 min-h-[600px]">
            <div className="border-b border-gray-200 pb-4 mb-6">
                <h2 className="text-lg font-bold text-gray-800">
                    {isEdit ? '게시글 수정하기' : (userRole === 'OWNER' ? '사장님 구인 게시글 작성' : '파트너 구직 게시글 작성')}
                </h2>
            </div>
            <form onSubmit={handleFinalSubmit} className="space-y-6 max-w-2xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-bold text-gray-600 mb-1.5">카테고리</label>
                        <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border border-gray-300 rounded-sm p-2.5 text-sm outline-none">
                            <option value="음식점">음식점</option>
                            <option value="카페">카페</option>
                            <option value="주점">주점</option>
                            <option value="판매업">판매업</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-600 mb-1.5">{userRole === 'OWNER' ? '사업장 위치' : '희망 지역'}</label>
                        <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="예: 강남구 역삼동" className="w-full border border-gray-300 rounded-sm p-2.5 text-sm outline-none" required />
                    </div>
                </div>

                {userRole === 'OWNER' ? (
                    <div className="bg-[#fafffc] border border-[#e0f7e9] p-5 rounded-md space-y-4">
                        <h3 className="font-bold text-sm text-[#03C75A]">💰 동업 지분 조건</h3>
                        <div className="grid grid-cols-3 gap-4">
                            <input type="number" value={deposit || ''} onChange={(e) => setDeposit(Number(e.target.value))} className="border p-2 text-sm rounded" placeholder="보증금" />
                            <input type="number" value={rightsMoney || ''} onChange={(e) => setRightsMoney(Number(e.target.value))} className="border p-2 text-sm rounded" placeholder="권리금" />
                            <input type="number" value={salary || ''} onChange={(e) => setSalary(Number(e.target.value))} className="border p-2 text-sm rounded" placeholder="월급" />
                        </div>
                        <p className="text-xs text-gray-500">예상 지분율: <span className="font-bold text-red-500">{calculateEquity().toFixed(2)}%</span></p>
                    </div>
                ) : (
                    <div className="bg-[#f8f9fb] border border-[#2D87FF]/20 p-5 rounded-md space-y-4">
                        <h3 className="font-bold text-sm text-[#2D87FF]">🤝 파트너 역량</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <input type="text" value={specialty} onChange={(e) => setSpecialty(e.target.value)} className="border p-2 text-sm rounded" placeholder="전문 분야" />
                            <input type="text" value={experience} onChange={(e) => setExperience(e.target.value)} className="border p-2 text-sm rounded" placeholder="총 경력" />
                        </div>
                    </div>
                )}

                <div className="space-y-4">
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="제목" className="w-full border p-3 text-sm font-bold rounded" required />
                    <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="상세 내용" className="w-full h-60 border p-4 text-sm rounded resize-none" required />
                </div>

                <div className="flex space-x-2">
                    <button type="submit" style={{ backgroundColor: accentColor }} className="flex-1 text-white py-4 rounded font-bold">{isEdit ? '수정 완료' : '등록하기'}</button>
                    <button type="button" onClick={onCancel} className="px-8 border rounded text-gray-600">취소</button>
                </div>
            </form>
        </div>
    );
};
