
import React, { useState } from 'react';
import { CafeNavbar } from './CafeNavbar';
import { PostList } from './PostList';
import { PostDetail } from './PostDetail';
import { WritePost } from './WritePost';
import { Login } from './Login';
import { ChatRoom } from './ChatRoom';
import { Post, User, AppView, PostFilter } from '../../types';

const generateMockPosts = (): Post[] => {
  const posts: Post[] = [];

  const randomNicknames = [
    "하늘구름", "초코파이", "바다여행", "산들바람", "커피한잔", "달빛사냥", "별빛이내린다", "초록숲", "파란하늘", "꿈꾸는자",
    "노력파", "일상기록", "행복찾기", "소소한기쁨", "내일은맑음", "기분좋은날", "웃음꽃", "희망찬가", "푸른들판", "맑은샘물",
    "단단한마음", "열정맨", "꾸준히", "천천히걷기", "함께라면", "서로돕기", "좋은인연", "믿음직", "성실한", "지혜로운",
    "구름위", "우유빛깔", "바람돌이", "햇살가득", "라떼는말야", "그림자", "새벽공기", "노을빛", "겨울나무", "봄날의햇살"
  ];

  const ownerTitles = [
    "역삼동 한식당 주방 책임 파트너 모십니다 (지분 5% 확정)",
    "연남동 디저트 카페, 베이킹 가능하신 동업자분 찾아요",
    "성수동 메인 상권 펍, 홀 매니징 지분 파트너 급구",
    "강남역 이자카야 확장 이전, 실무 운영 점장님 지분 드림",
    "여의도 직장인 상권 카페, 아침/점심 피크 타임 책임제",
    "잠실 송리단길 신규 브런치 카페, 공동 창업 멤버 모집",
    "익선동 한옥 펍, 감각 있는 운영 파트너와 함께하고 싶습니다",
    "홍대 배달 전문점 2호점, 지점장급 파트너 모십니다",
    "청담동 일식 다이닝, 경력직 셰프님께 지분 공유 제안",
    "한남동 와인바, 와인 전문가 파트너분 기다립니다",
    "분당 서현동 고기집, 홀 서비스 책임 파트너 구인",
    "일산 밤리단길 카페, 로스팅 가능하신 분과 동업 희망",
    "수원 인계동 대형 주점, 야간 운영 책임 파트너 찾아요",
    "부산 해운대 오션뷰 카페, 지분 투자형 파트너 모객",
    "대구 동성로 패션 잡화 매장, 온라인 마케팅 파트너 모집",
    "광주 상무지구 이자카야, 주방 실무 파트너 지분 8% 제안",
    "대전 둔산동 퓨전 요리집, 메뉴 개발 파트너와 함께해요",
    "인천 송도 브런치, 운영 전반 맡아주실 실무 파트너",
    "압구정 로데오 칵테일바, 바텐더 출신 파트너분 찾습니다",
    "가로수길 의류 편집샵, 매장 관리 및 판매 파트너",
    "서촌 감성 북카페, 조용한 운영 함께하실 분 구함",
    "망원동 수제버거집, 패티 개발 및 조리 파트너 모집",
    "연희동 중식당, 주방장 출신 동업자분 모십니다",
    "문정동 법조단지 카페, 샌드위치 제조 가능 파트너",
    "판교 테크노밸리 호프집, 직장인 대상 운영 파트너",
    "동대문 의류 도매, 해외 영업 가능 파트너 찾습니다",
    "마곡지구 샤브샤브 전문점, 홀 총괄 파트너 구인",
    "남양주 별내 대형 베이커리, 생산 부장급 파트너",
    "김포 구래동 코인노래방, 오토 매장 관리 파트너",
    "신촌 대학가 가성비 주점, 젊은 감각의 파트너 모집"
  ];

  const partnerTitles = [
    "경력 15년 일식 전문 셰프, 강남권 동업지 찾습니다",
    "스타벅스 점장 출신, 카페 창업 및 운영 파트너 지원",
    "유명 호텔 베이커리 출신, 디저트 카페 동업 희망",
    "MZ세대 취향 저격 주점 기획자, 실무 파트너로 참여 원함",
    "인테리어 및 브랜딩 가능, 신규 음식점 동업하실 사장님?",
    "프랜차이즈 본사 R&D 출신, 메뉴 개발 전담 가능합니다",
    "자본금 1억 보유, 유망한 식당 지분 참여 및 운영 희망",
    "소셜 마케팅 전문가, 매장 홍보 책임지고 매출 키우겠습니다",
    "바리스타 챔피언십 입상 경력, 하이엔드 카페 파트너 희망",
    "전통주 소믈리에, 퓨전 한식 주점 공동 창업 원해요",
    "고기집 운영 경력 10년, 주방 시스템 구축해드립니다",
    "양식 파인다이닝 수셰프 출신, 동업 기회 찾고 있습니다",
    "20대 젊은 패기의 바텐더, 힙한 바 동업 도전합니다",
    "해외 조리학교 졸업 후 귀국, 새로운 컨셉 식당 파트너",
    "홀 서비스 및 CS 전문가, 친절한 매장 만들기 자신 있음",
    "베트남 음식 전문가, 쌀국수 전문점 지분제로 참여 희망",
    "반려견 카페 운영 경험자, 애견 카페 동업 사장님 찾음",
    "피자/파스타 전문 조리사, 이탈리안 레스토랑 파트너",
    "인플루언서 마케팅 가능, 쇼핑몰이나 카페 동업 원함",
    "전직 회계사 출신, 매장 경영 관리 및 자산 관리 전담",
    "재생 건축 및 공간 기획자, 카페 인테리어 공유 창업",
    "전국 맛집 투어 블로거 출신, 기획형 식당 파트너 지원",
    "중식 20년 외길 인생, 사부님 소리 듣는 주방장입니다",
    "샐러드/샌드위치 전문, 건강식 브랜드 런칭 파트너 원함",
    "칵테일/위스키 조예 깊음, 정통 바 지분 참여 희망",
    "중장비 면허 보유, 대형 현장 식당 운영 파트너 가능",
    "메이크업 아티스트, 뷰티 복합 문화공간 동업 찾습니다",
    "유튜브 요리 채널 운영 중, 오프라인 매장 지분 참여",
    "플로리스트, 꽃 카페나 웨딩 관련 동업 희망합니다",
    "전직 운동선수 출신, 헬스 푸드 전문점 파트너 지원"
  ];

  const categories = ['음식점', '카페', '주점', '판매업'];
  const locations = ['강남구 역삼동', '서초구 반포동', '마포구 연남동', '송파구 잠실동', '종로구 익선동', '성동구 성수동', '영등포구 여의도동', '관악구 봉천동'];

  // 사장님 30개
  for (let i = 0; i < 30; i++) {
    const deposit = 30000000 + (i * 2500000);
    const rightsMoney = 20000000 + (i * 1500000);
    const monthlySalary = 3000000 + (i * 100000);
    const equity = (monthlySalary / (deposit + rightsMoney)) * 100;
    const day = (30 - Math.floor(i / 1.5)).toString().padStart(2, '0');

    posts.push({
      id: `O-${i + 1}`,
      type: 'OFFER',
      category: categories[i % categories.length],
      title: ownerTitles[i % ownerTitles.length],
      author: randomNicknames[i % randomNicknames.length],
      content: `성업 중인 매장의 성장을 함께 이끌어갈 파트너분을 찾습니다.\n\n위치: ${locations[i % locations.length]}\n월급 ${monthlySalary.toLocaleString()}원을 지분으로 전환하여 동업하실 분 모십니다.`,
      date: `2025.03.${day}`,
      views: Math.floor(Math.random() * 200) + 50,
      deposit, rightsMoney, monthlySalary, equityOffered: equity,
      location: locations[i % locations.length]
    });
  }

  // 파트너 30개
  for (let i = 0; i < 30; i++) {
    const day = (30 - Math.floor(i / 1.5)).toString().padStart(2, '0');
    posts.push({
      id: `S-${i + 1}`,
      type: 'SEEKING',
      category: categories[(i + 1) % categories.length],
      title: partnerTitles[i % partnerTitles.length],
      author: randomNicknames[(i + 15) % randomNicknames.length],
      content: `준비된 파트너로서 성공 신화를 써내려갈 사장님을 찾습니다.\n\n희망지역: ${locations[(i + 2) % locations.length]}\n분야: ${categories[(i + 1) % categories.length]} 실무 총괄 가능`,
      date: `2025.03.${day}`,
      views: Math.floor(Math.random() * 100) + 20,
      location: locations[(i + 2) % locations.length],
      specialty: `${categories[(i + 1) % categories.length]} 전문가`,
      experience: `경력 ${5 + (i % 10)}년`
    });
  }
  return posts.sort((a, b) => b.date.localeCompare(a.date));
};

const MOCK_POSTS = generateMockPosts();

function DongupApp() {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<AppView>(AppView.LIST);
  const [filter, setFilter] = useState<PostFilter>('OFFER');
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [chatPartner, setChatPartner] = useState<{ name: string, title: string } | null>(null);

  const isOwnerMode = filter === 'OFFER';
  const accentColor = isOwnerMode ? '#03C75A' : '#2D87FF';

  const handleLoginSuccess = (userData: any) => {
    setUser(userData);
    setView(AppView.LIST);
  };

  const handleLogout = () => {
    setUser(null);
    setView(AppView.LIST);
    setSelectedPost(null);
  };

  const checkAuthAndExecute = (action: () => void) => {
    if (!user) {
      alert("로그인이 필요한 서비스입니다.");
      setView(AppView.LOGIN);
      return;
    }
    action();
  };

  const handleSelectPost = (post: Post) => {
    checkAuthAndExecute(() => {
      setSelectedPost(post);
      setView(AppView.DETAIL);
    });
  };

  const handleChatInitiate = (partnerName: string, postTitle: string) => {
    setChatPartner({ name: partnerName, title: postTitle });
    setView(AppView.CHAT);
  };

  const handleWriteClick = () => {
    checkAuthAndExecute(() => {
      setSelectedPost(null);
      setView(AppView.WRITE);
    });
  };

  const handleEditClick = (post: Post) => {
    setSelectedPost(post);
    setView(AppView.EDIT);
  };

  const handleDeletePost = (postId: string) => {
    setPosts(posts.filter(p => p.id !== postId));
    setView(AppView.LIST);
    setSelectedPost(null);
    alert("게시글이 삭제되었습니다.");
  };

  const handleSubmitPost = (postData: any) => {
    if (postData.id && !postData.id.startsWith('NEW')) {
      setPosts(posts.map(p => p.id === postData.id ? { ...p, ...postData } : p));
      alert("게시글이 수정되었습니다.");
    } else {
      const newPost: Post = {
        id: `NEW-${Date.now()}`,
        author: user?.name || '익명',
        date: new Date().toLocaleDateString().replace(/\. /g, '.').slice(0, -1),
        views: 0,
        ...postData
      };
      setPosts([newPost, ...posts]);
      setFilter(newPost.type);
      alert("게시글이 등록되었습니다.");
    }
    setView(AppView.LIST);
    setSelectedPost(null);
  };

  const navigateToFilter = (f: PostFilter) => {
    setFilter(f);
    setView(AppView.LIST);
    setSelectedPost(null);
  };

  const handleGlobalNavigate = (v: AppView, f?: PostFilter) => {
    if (v === AppView.LOGIN) {
      setView(AppView.LOGIN);
    } else {
      if (f) setFilter(f);
      setView(v);
      setSelectedPost(null);
    }
  };

  if (view === AppView.LOGIN) {
    return (
      <div className="relative">
        <button
          onClick={() => setView(AppView.LIST)}
          className="absolute top-4 left-4 z-50 text-gray-500 font-bold bg-white px-4 py-2 rounded shadow-sm hover:bg-gray-50 transition"
        >
          &larr; 게시판으로 돌아가기
        </button>
        <Login onNext={handleLoginSuccess} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f9f9f9] text-gray-800">
      <CafeNavbar user={user} onNavigate={handleGlobalNavigate} onLogout={handleLogout} />

      <div className="max-w-[1080px] mx-auto mt-6 flex flex-col md:flex-row gap-6 px-4 md:px-0 pb-20">

        {/* Sidebar Menu */}
        <div className="hidden md:block w-[200px] flex-shrink-0">
          <div className="bg-white border border-gray-200 rounded-sm mb-4 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50/50 text-center">
              <div
                style={{ backgroundColor: accentColor }}
                className="w-16 h-16 rounded-full mx-auto flex items-center justify-center text-white font-black shadow-inner border-2 border-white mb-2"
              >
                <span className="text-lg">{user ? user.name[0] : 'D'}</span>
              </div>
              <div className="font-bold text-sm truncate">{user ? user.name : '방문객님'}</div>
              <div className="text-[10px] text-gray-400">{user ? '실명인증 완료' : '로그인 필요'}</div>
            </div>
            <div className="p-3">
              <button
                onClick={handleWriteClick}
                style={{ backgroundColor: accentColor }}
                className="w-full text-white py-2 rounded-sm font-bold text-xs flex items-center justify-center space-x-1 hover:brightness-110 shadow-sm"
              >
                <span>+ 나도 글쓰기</span>
              </button>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-sm overflow-hidden shadow-sm">
            <div className={`p-3 bg-gray-50 border-b border-gray-100 font-bold text-xs ${isOwnerMode ? 'text-[#03C75A]' : 'text-[#2D87FF]'}`}>게시판 카테고리</div>
            <ul className="text-xs">
              <li onClick={() => navigateToFilter('OFFER')} className={`p-3 hover:bg-gray-50 cursor-pointer font-bold ${filter === 'OFFER' ? 'text-[#03C75A] bg-green-50' : 'text-gray-800'}`}>사장님 구인</li>
              <li onClick={() => navigateToFilter('SEEKING')} className={`p-3 hover:bg-gray-50 cursor-pointer font-bold ${filter === 'SEEKING' ? 'text-[#2D87FF] bg-blue-50' : 'text-gray-800'}`}>파트너 구직</li>
            </ul>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 bg-white border border-gray-200 min-h-[700px] shadow-sm">
          {view === AppView.LIST && (
            <PostList
              posts={posts}
              filter={filter}
              onFilterChange={setFilter}
              onSelectPost={handleSelectPost}
              onChangeView={(v) => v === AppView.WRITE ? handleWriteClick() : setView(v)}
            />
          )}
          {view === AppView.DETAIL && selectedPost && (
            <PostDetail post={selectedPost} currentUser={user} onBack={() => setView(AppView.LIST)} onChat={handleChatInitiate} onEdit={handleEditClick} onDelete={handleDeletePost} />
          )}
          {(view === AppView.WRITE || view === AppView.EDIT) && (
            <WritePost authorName={user?.name || ''} userRole={user?.role || (filter === 'OFFER' ? 'OWNER' : 'PARTNER')} initialPost={selectedPost} onCancel={() => setView(selectedPost ? AppView.DETAIL : AppView.LIST)} onSubmit={handleSubmitPost} />
          )}
          {view === AppView.CHAT && chatPartner && (
            <ChatRoom partnerName={chatPartner.name} postTitle={chatPartner.title} onBack={() => setView(AppView.DETAIL)} />
          )}
        </div>
      </div>
    </div>
  );
}

export default DongupApp;
