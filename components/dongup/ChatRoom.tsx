import React, { useState, useRef, useEffect } from 'react';

interface Props {
    partnerName: string;
    postTitle: string;
    onBack: () => void;
}

interface Message {
    id: number;
    text: string;
    isMe: boolean;
    time: string;
}

export const ChatRoom: React.FC<Props> = ({ partnerName, postTitle, onBack }) => {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, text: `안녕하세요! "${postTitle}" 게시글 보고 연락드립니다.`, isMe: true, time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }) }
    ]);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }, [messages]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const newMessage: Message = {
            id: Date.now(),
            text: input,
            isMe: true,
            time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, newMessage]);
        setInput('');

        // 자동 응답 시뮬레이션
        setTimeout(() => {
            const autoReply: Message = {
                id: Date.now() + 1,
                text: "네, 확인했습니다. 조건 협의 가능합니다. 혹시 연락 가능한 시간대가 어떻게 되시나요?",
                isMe: false,
                time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, autoReply]);
        }, 1500);
    };

    return (
        <div className="flex flex-col h-[700px] bg-[#B2C7D9] rounded-lg overflow-hidden shadow-xl border border-gray-200">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 p-4 flex items-center space-x-3">
                <button onClick={onBack} className="text-gray-600 hover:text-gray-800 text-xl">&larr;</button>
                <div>
                    <div className="font-bold text-gray-800">{partnerName}님과의 대화</div>
                    <div className="text-xs text-gray-400 truncate max-w-[200px]">{postTitle}</div>
                </div>
            </div>

            {/* Message Area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map(m => (
                    <div key={m.id} className={`flex ${m.isMe ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[70%] px-4 py-2.5 rounded-xl text-sm shadow-sm ${m.isMe ? 'bg-[#FEE500] text-gray-800 rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none'}`}>
                            <p>{m.text}</p>
                            <p className={`text-[10px] mt-1 ${m.isMe ? 'text-yellow-700' : 'text-gray-400'}`}>{m.time}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="bg-white p-4 border-t border-gray-200 flex items-center space-x-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="메시지를 입력하세요..."
                    className="flex-1 border border-gray-300 rounded-full px-4 py-2.5 text-sm outline-none focus:border-[#03C75A]"
                />
                <button type="submit" className="bg-[#03C75A] text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-[#02b350]">전송</button>
            </form>
        </div>
    );
};
