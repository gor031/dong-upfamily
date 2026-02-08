import React, { useState } from 'react';
import { Post, User } from '../../types';

interface Props {
    post: Post;
    currentUser: User | null;
    onBack: () => void;
    onChat: (partnerName: string, postTitle: string) => void;
    onEdit: (post: Post) => void;
    onDelete: (postId: string) => void;
}

interface Comment {
    id: number;
    author: string;
    content: string;
    date: string;
}

export const PostDetail: React.FC<Props> = ({ post, currentUser, onBack, onChat, onEdit, onDelete }) => {
    const isOffer = post.type === 'OFFER';
    const isAuthor = currentUser?.name === post.author;
    const [commentInput, setCommentInput] = useState('');
    const [statusMessage, setStatusMessage] = useState<string | null>(null);
    const [isReportModalOpen, setIsReportModalOpen] = useState(false);
    const [reportReason, setReportReason] = useState('');

    const [comments, setComments] = useState<Comment[]>([
        { id: 1, author: "미래의동업자", content: "조건이 정말 좋네요! 지분 협의 가능한가요?", date: "2025.03.20" },
        { id: 2, author: "열정맨", content: "관심 있습니다. 채팅 확인 부탁드려요.", date: "2025.03.21" }
    ]);

    const showStatus = (msg: string) => {
        setStatusMessage(msg);
        setTimeout(() => setStatusMessage(null), 3000);
    };

    const handleCommentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!commentInput.trim()) return;

        const newComment: Comment = {
            id: Date.now(),
            author: currentUser?.name || "나(실명인증)",
            content: commentInput,
            date: new Date().toLocaleDateString().replace(/\. /g, '.').slice(0, -1)
        };

        setComments([...comments, newComment]);
        setCommentInput('');
        showStatus('댓글이 등록되었습니다.');
    };

    const handleChatInquiry = () => {
        onChat(post.author, post.title);
    };

    const submitReport = (e: React.FormEvent) => {
        e.preventDefault();
        if (!reportReason) {
            alert("신고 사유를 선택해주세요.");
            return;
        }
        setIsReportModalOpen(false);
        showStatus("게시글 신고가 정상적으로 접수되었습니다.");
    };

    const handleDelete = () => {
        if (window.confirm("정말로 이 게시글을 삭제하시겠습니까?")) {
            onDelete(post.id);
        }
    };

    return (
        <div className="w-full bg-white border border-gray-200 p-4 md:p-8 min-h-[500px] relative">
            {/* Toast Notification */}
            {statusMessage && (
                <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] bg-gray-800 text-white px-6 py-3 rounded-full shadow-2xl text-sm font-bold animate-bounce">
                    {statusMessage}
                </div>
            )}

            {/* Report Modal */}
            {isReportModalOpen && (
                <div className="fixed inset-0 bg-black/50 z-[200] flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg shadow-2xl w-full max-w-md p-6">
                        <h3 className="text-lg font-bold text-gray-800 mb-4">게시글 신고</h3>
                        <form onSubmit={submitReport} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">신고 사유 선택</label>
                                <div className="space-y-2">
                                    {['부적절한 홍보 게시물', '허위 정보 포함', '음란성/욕설', '사기 의심', '기타'].map(reason => (
                                        <label key={reason} className="flex items-center space-x-2 text-sm cursor-pointer hover:bg-gray-50 p-2 rounded">
                                            <input
                                                type="radio"
                                                name="report"
                                                value={reason}
                                                onChange={(e) => setReportReason(e.target.value)}
                                                className="accent-[#03C75A]"
                                            />
                                            <span>{reason}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                            <textarea
                                placeholder="상세 내용을 입력해주세요 (선택)"
                                className="w-full border border-gray-200 rounded p-3 text-sm h-24 outline-none focus:border-[#03C75A] resize-none"
                            ></textarea>
                            <div className="flex space-x-2 pt-2">
                                <button type="submit" className="flex-1 bg-red-500 text-white py-3 rounded font-bold hover:bg-red-600 transition">신고하기</button>
                                <button type="button" onClick={() => setIsReportModalOpen(false)} className="flex-1 bg-gray-100 text-gray-600 py-3 rounded font-bold hover:bg-gray-200 transition">취소</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="mb-4">
                <div className="flex justify-between items-start">
                    <button onClick={onBack} className="text-xs text-gray-500 hover:underline mb-2 flex items-center">
                        <span className="mr-1">&lt;</span> 목록으로 돌아가기
                    </button>
                    {isAuthor && (
                        <div className="flex space-x-2 text-xs">
                            <button onClick={() => onEdit(post)} className="text-blue-600 hover:underline">수정</button>
                            <span className="text-gray-300">|</span>
                            <button onClick={handleDelete} className="text-red-500 hover:underline">삭제</button>
                        </div>
                    )}
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-1">
                    <span className={isOffer ? "text-[#03C75A] mr-2" : "text-[#2D87FF] mr-2"}>[{post.category}]</span>
                    {post.title}
                </h2>
                <div className="flex items-center text-xs text-gray-400 space-x-3 border-b border-gray-100 pb-3">
                    <span className="text-gray-700 font-bold">{post.author}</span>
                    <span>|</span>
                    <span>{post.date}</span>
                    <span>|</span>
                    <span>조회 {post.views}</span>
                </div>
            </div>

            {/* Financial or Capability Summary Card */}
            {isOffer ? (
                <div className="bg-[#fafffc] border border-[#e0f7e9] p-4 rounded-md mb-6 shadow-sm">
                    <h4 className="text-[#03C75A] font-bold text-sm mb-3 border-b border-[#e0f7e9] pb-2 flex items-center">
                        <span className="mr-1.5">💰</span> 사장님 지분 제안 요약
                    </h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span className="text-gray-500 block text-[10px] uppercase tracking-wider">보증금</span>
                            <span className="font-medium text-gray-800">{(post.deposit || 0).toLocaleString()}원</span>
                        </div>
                        <div>
                            <span className="text-gray-500 block text-[10px] uppercase tracking-wider">권리금</span>
                            <span className="font-medium text-gray-800">{(post.rightsMoney || 0).toLocaleString()}원</span>
                        </div>
                        <div>
                            <span className="text-gray-500 block text-[10px] uppercase tracking-wider">지분전환 월급</span>
                            <span className="font-bold text-blue-600">{(post.monthlySalary || 0).toLocaleString()}원</span>
                        </div>
                        <div>
                            <span className="text-gray-500 block text-[10px] uppercase tracking-wider">최종 지분율</span>
                            <span className="font-black text-red-500 text-xl">{(post.equityOffered || 0).toFixed(2)}%</span>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="bg-[#f8f9fb] border border-[#2D87FF]/20 p-4 rounded-md mb-6 shadow-sm">
                    <h4 className="text-[#2D87FF] font-bold text-sm mb-3 border-b border-[#2D87FF]/20 pb-2 flex items-center">
                        <span className="mr-1.5">🤝</span> 파트너 역량 요약
                    </h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span className="text-gray-500 block text-[10px] uppercase tracking-wider">전문 분야</span>
                            <span className="font-bold text-[#2D87FF]">{post.specialty || '미지정'}</span>
                        </div>
                        <div>
                            <span className="text-gray-500 block text-[10px] uppercase tracking-wider">총 경력</span>
                            <span className="font-medium text-gray-800">{post.experience || '정보 없음'}</span>
                        </div>
                        <div className="col-span-2">
                            <span className="text-gray-500 block text-[10px] uppercase tracking-wider">희망 지역</span>
                            <span className="font-medium text-gray-800">{post.location}</span>
                        </div>
                    </div>
                </div>
            )}

            <div className="prose max-w-none text-sm leading-relaxed text-gray-800 whitespace-pre-wrap min-h-[250px] border-b border-gray-100 pb-10 mb-6">
                {post.content}
            </div>

            {/* Action Buttons */}
            <div className="py-6 flex flex-col md:flex-row items-center justify-between border-b border-gray-100 mb-8 gap-4">
                <div className="flex space-x-2 w-full md:w-auto">
                    {!isAuthor && (
                        <button
                            onClick={handleChatInquiry}
                            style={{ backgroundColor: isOffer ? '#03C75A' : '#2D87FF' }}
                            className="flex-1 md:flex-none text-sm text-white px-8 py-3.5 rounded-sm font-bold hover:brightness-110 active:scale-95 transition shadow-md"
                        >
                            채팅으로 문의하기
                        </button>
                    )}
                    <button
                        onClick={() => setIsReportModalOpen(true)}
                        className="flex-1 md:flex-none text-sm border border-gray-300 px-6 py-3.5 rounded-sm hover:bg-gray-50 text-gray-600 active:scale-95 transition"
                    >
                        게시글 신고
                    </button>
                </div>
                <button onClick={onBack} className="text-sm text-gray-500 hover:text-gray-800 font-medium">
                    목록으로 돌아가기
                </button>
            </div>

            {/* Comment Section */}
            <div className="bg-[#f9f9fb] p-5 md:p-8 rounded-lg border border-gray-100">
                <div className="font-bold text-base text-gray-800 mb-6 flex items-center">
                    댓글 <span className={isOffer ? "text-[#03C75A] ml-2 bg-green-100 px-2 py-0.5 rounded-full text-xs" : "text-[#2D87FF] ml-2 bg-blue-100 px-2 py-0.5 rounded-full text-xs"}>{comments.length}</span>
                </div>

                {/* Comment List */}
                <div className="space-y-6 mb-8">
                    {comments.length > 0 ? comments.map((comment) => (
                        <div key={comment.id} className="border-b border-gray-200 pb-5 last:border-0 last:pb-0">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-xs font-bold text-gray-700 flex items-center">
                                    <span className="w-1.5 h-1.5 bg-gray-300 rounded-full mr-2"></span>
                                    {comment.author}
                                </span>
                                <span className="text-[10px] text-gray-400 font-mono">{comment.date}</span>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed pl-3.5 border-l-2 border-gray-100">
                                {comment.content}
                            </p>
                        </div>
                    )) : (
                        <div className="text-center py-10 text-gray-400 text-sm">첫 댓글을 남겨보세요.</div>
                    )}
                </div>

                {/* Comment Input */}
                <div className={`bg-white border border-gray-300 rounded-lg shadow-sm focus-within:ring-2 ${isOffer ? 'focus-within:ring-[#03C75A]/20' : 'focus-within:ring-[#2D87FF]/20'} transition-all overflow-hidden`}>
                    <textarea
                        value={commentInput}
                        onChange={(e) => setCommentInput(e.target.value)}
                        placeholder="동업에 대한 궁금한 점을 댓글로 남겨주세요. 상대방에게 알림이 전송됩니다."
                        className="w-full h-24 p-4 text-sm outline-none resize-none border-b border-gray-100"
                    />
                    <div className="flex justify-between items-center p-3 bg-gray-50">
                        <span className="text-[10px] text-gray-400">명예훼손이나 비방글은 예고없이 삭제될 수 있습니다.</span>
                        <button
                            onClick={handleCommentSubmit}
                            disabled={!commentInput.trim()}
                            style={{ backgroundColor: commentInput.trim() ? (isOffer ? '#03C75A' : '#2D87FF') : '#e5e7eb' }}
                            className={`text-xs font-bold py-2 px-6 rounded-md transition-all shadow-sm ${commentInput.trim() ? 'text-white hover:brightness-110 active:scale-95' : 'text-gray-400 cursor-not-allowed'}`}
                        >
                            댓글 등록
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
