import React, { useState, useMemo } from 'react';
import { Post, AppView, PostFilter } from '../../types';

interface Props {
    posts: Post[];
    filter: PostFilter;
    onSelectPost: (post: Post) => void;
    onChangeView: (view: AppView) => void;
    onFilterChange: (filter: PostFilter) => void;
}

export const PostList: React.FC<Props> = ({ posts, filter, onSelectPost, onChangeView, onFilterChange }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [searchTarget, setSearchTarget] = useState('all');
    const [selectedCategory, setSelectedCategory] = useState('전체');
    const [selectedLocation, setSelectedLocation] = useState('전체');

    // 필터 옵션
    const categories = ['전체', '음식점', '카페', '주점', '판매업'];
    const locations = ['전체', '강남구', '서초구', '마포구', '송파구', '종로구', '성동구', '영등포구', '관악구'];

    // 테마 설정
    const isOwnerTheme = filter === 'OFFER';
    const themeText = isOwnerTheme ? 'text-[#03C75A]' : 'text-[#2D87FF]';
    const themeBtn = isOwnerTheme ? 'bg-[#03C75A] hover:bg-[#02b350]' : 'bg-[#2D87FF] hover:bg-[#1a73e8]';

    // 합산 필터링 로직 (AND 조건)
    const filteredPosts = useMemo(() => {
        return posts
            .filter(post => post.type === filter)
            .filter(post => {
                // 1. 업종(카테고리) 필터
                if (selectedCategory !== '전체' && post.category !== selectedCategory) return false;

                // 2. 지역 필터
                if (selectedLocation !== '전체' && !post.location.includes(selectedLocation)) return false;

                // 3. 텍스트 검색 필터
                if (!searchQuery) return true;
                const q = searchQuery.toLowerCase();
                if (searchTarget === 'author') return post.author.toLowerCase().includes(q);
                if (searchTarget === 'title') return post.title.toLowerCase().includes(q);
                return post.title.toLowerCase().includes(q) || post.content.toLowerCase().includes(q);
            });
    }, [posts, filter, selectedCategory, selectedLocation, searchQuery, searchTarget]);

    const handleReset = () => {
        setSelectedCategory('전체');
        setSelectedLocation('전체');
        setSearchQuery('');
    };

    return (
        <div className="w-full">
            {/* 탭 메뉴 */}
            <div className="flex border-b border-gray-200 bg-[#f8f9fa]">
                <button onClick={() => onFilterChange('OFFER')} className={`flex-1 py-4 text-sm font-bold transition-all border-r border-gray-200 ${isOwnerTheme ? 'bg-white text-[#03C75A] border-t-2 border-[#03C75A] -mb-[1px]' : 'text-gray-400 hover:text-gray-600'}`}>👨‍🍳 사장님 구인</button>
                <button onClick={() => onFilterChange('SEEKING')} className={`flex-1 py-4 text-sm font-bold transition-all ${!isOwnerTheme ? 'bg-white text-[#2D87FF] border-t-2 border-[#2D87FF] -mb-[1px]' : 'text-gray-400 hover:text-gray-600'}`}>🤝 파트너 구직</button>
            </div>

            {/* 고급 합산 필터 바 */}
            <div className="p-4 bg-white border-b border-gray-100">
                <div className="flex flex-wrap items-center gap-3 bg-gray-50 p-3 rounded-md border border-gray-200">
                    <div className="flex items-center space-x-2">
                        <span className="text-[11px] font-bold text-gray-500">업종</span>
                        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="text-xs border border-gray-300 rounded px-2 py-1.5 bg-white outline-none focus:border-gray-400 min-w-[100px]">
                            {categories.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>

                    <div className="flex items-center space-x-2 border-l border-gray-200 pl-3">
                        <span className="text-[11px] font-bold text-gray-500">지역</span>
                        <select value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)} className="text-xs border border-gray-300 rounded px-2 py-1.5 bg-white outline-none focus:border-gray-400 min-w-[100px]">
                            {locations.map(l => <option key={l} value={l}>{l}</option>)}
                        </select>
                    </div>

                    <div className="flex-1 min-w-[200px] flex items-center space-x-2 border-l border-gray-200 pl-3">
                        <div className="flex border border-gray-300 rounded overflow-hidden flex-1 bg-white">
                            <select value={searchTarget} onChange={(e) => setSearchTarget(e.target.value)} className="bg-gray-100 border-r border-gray-300 px-2 py-1.5 text-[11px] outline-none">
                                <option value="all">전체</option>
                                <option value="title">제목</option>
                                <option value="author">작성자</option>
                            </select>
                            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="검색어 입력" className="px-3 py-1.5 w-full text-xs outline-none" />
                        </div>
                    </div>

                    <button onClick={handleReset} className="text-[11px] text-gray-400 hover:text-gray-600 font-medium underline">초기화</button>
                </div>
            </div>

            {/* 목록 헤더 */}
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white">
                <div className="flex items-center space-x-2">
                    <h3 className={`font-bold text-base ${themeText}`}>
                        {isOwnerTheme ? '지분 공유 파트너를 찾습니다' : '함께 성공할 가게를 찾습니다'}
                    </h3>
                    <span className="text-gray-400 text-[11px] ml-2">검색결과 <span className="font-bold text-gray-600">{filteredPosts.length}</span>건</span>
                </div>
                <button onClick={() => onChangeView(AppView.WRITE)} className={`text-[12px] px-4 py-1.5 rounded-sm font-bold text-white transition shadow-sm ${themeBtn}`}>글쓰기</button>
            </div>

            {/* 게시글 테이블 */}
            <div className="w-full overflow-x-auto">
                <table className="w-full text-xs md:text-[13px] text-left border-collapse">
                    <thead className="bg-[#fafafa] border-b border-gray-200 text-gray-500 font-normal">
                        <tr>
                            <th className="py-3 px-4 w-16 text-center">번호</th>
                            <th className="py-3 px-4">제목</th>
                            <th className="py-3 px-4 w-28 text-center">작성자</th>
                            <th className="py-3 px-4 w-24 text-center">작성일</th>
                            <th className="py-3 px-4 w-20 text-center">조회</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredPosts.length > 0 ? (
                            filteredPosts.map((post) => (
                                <tr key={post.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors group">
                                    <td className="py-3 px-4 text-center text-gray-400">{post.id}</td>
                                    <td className="py-3 px-4">
                                        <div className="flex flex-col md:flex-row md:items-center">
                                            <div className="flex items-center">
                                                <span className="text-gray-400 mr-1.5 font-medium whitespace-nowrap">[{post.category}]</span>
                                                <span onClick={() => onSelectPost(post)} className="cursor-pointer group-hover:underline text-gray-800 font-medium truncate max-w-[200px] md:max-w-md">{post.title}</span>
                                            </div>
                                            <div className="flex items-center mt-1 md:mt-0 md:ml-3 space-x-2">
                                                <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">{post.location.split(' ')[0]}</span>
                                                {post.equityOffered && <span className="bg-red-50 text-red-500 text-[10px] px-1.5 py-0.5 rounded-sm font-bold border border-red-100">지분 {post.equityOffered.toFixed(1)}%</span>}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-3 px-4 text-center text-gray-600 truncate">{post.author}</td>
                                    <td className="py-3 px-4 text-center text-gray-400">{post.date}</td>
                                    <td className="py-3 px-4 text-center text-gray-400">{post.views}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} className="py-20 text-center text-gray-400">검색 결과가 없습니다. <button onClick={handleReset} className="text-[#03C75A] font-bold underline ml-1">전체보기</button></td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* 하단 페이지네이션 */}
            <div className="p-8 bg-white border-t border-gray-100 flex justify-center">
                <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map(n => (
                        <button key={n} className={`w-8 h-8 text-xs border border-gray-200 rounded-sm hover:bg-gray-50 transition ${n === 1 ? `font-bold ${themeText} border-current bg-gray-50` : 'text-gray-400'}`}>{n}</button>
                    ))}
                </div>
            </div>
        </div>
    );
};
