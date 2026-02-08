
import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Search, 
  Store as StoreIcon, 
  Navigation, 
  UtensilsCrossed, 
  Loader2,
  ChevronRight,
  Heart,
  Settings2,
  Star,
  CheckCircle2,
  ArrowLeft,
  Phone,
  Clock,
  Share2,
  Plus,
  Trash2,
  Edit2,
  X,
  Lock,
  LogOut,
  Camera,
  Copy,
  Check,
  Image as ImageIcon,
  ShoppingBag,
  Minus,
  Receipt,
  Wallet,
  User,
  Users,
  Building2
} from 'lucide-react';
import { PartnerStore, MenuItem } from './types';

// --- 초기 데이터 (비밀번호 추가됨) ---
const INITIAL_PARTNERS: PartnerStore[] = [
  {
    id: 'p1',
    name: '시골 엄마 손맛 반찬',
    password: '1234',
    description: '30년 전통의 장맛! 화학 조미료 없이 명인이 직접 담근 장으로 깊은 맛을 냅니다.',
    imageUrl: 'https://images.unsplash.com/photo-1583563914555-e7ee72f7fb70?q=80&w=1000&auto=format&fit=crop',
    tags: ['전통', '무조미료', '장인'],
    rating: 4.9,
    location: '동네 중앙로 12길',
    revenue: 150000,
    menuList: [
      { id: 'm1-1', name: '된장찌개용 만능장 (500g)', price: 12000, soldOut: false },
      { id: 'm1-2', name: '전통 포기김치 (1kg)', price: 15000, soldOut: false },
      { id: 'm1-3', name: '고추장 멸치볶음', price: 6000, soldOut: false },
      { id: 'm1-4', name: '더덕구이', price: 10000, soldOut: true },
    ]
  },
  {
    id: 'p2',
    name: '도시 정원 샐러드 & 반찬',
    password: '1234',
    description: '바쁜 직장인을 위한 신선하고 가벼운 한 끼. 다이어트와 건강을 동시에 챙기세요.',
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000&auto=format&fit=crop',
    tags: ['신선', '다이어트', '모던'],
    rating: 4.7,
    location: '그린스퀘어 상가 1층',
    revenue: 320000,
    menuList: [
      { id: 'm2-1', name: '저염 연어 장', price: 13000, soldOut: false },
      { id: 'm2-2', name: '수비드 닭가슴살 샐러드', price: 8500, soldOut: false },
      { id: 'm2-3', name: '우엉 견과류 조림', price: 5000, soldOut: false },
      { id: 'm2-4', name: '아보카도 비빔밥 키트', price: 9000, soldOut: false },
    ]
  },
  {
    id: 'p3',
    name: '아이 좋아 키즈 키친',
    password: '1234',
    description: '맵지 않고 영양 가득! 우리 아이 첫 반찬은 유기농 재료로 만든 키즈 키친에서.',
    imageUrl: 'https://images.unsplash.com/photo-1598511797337-2997b373855a?q=80&w=1000&auto=format&fit=crop',
    tags: ['어린이', '유기농', '영양가득'],
    rating: 4.8,
    location: '해바라기 아파트 앞',
    revenue: 85000,
    menuList: [
      { id: 'm3-1', name: '맵지 않은 백김치', price: 7000, soldOut: false },
      { id: 'm3-2', name: '한우 야채 다짐볶음', price: 11000, soldOut: false },
      { id: 'm3-3', name: '부드러운 계란찜', price: 4000, soldOut: false },
      { id: 'm3-4', name: '수제 어묵바 (2개)', price: 5000, soldOut: false },
    ]
  }
];

interface CartItem {
  storeId: string;
  menu: MenuItem;
  quantity: number;
}

type UserRole = 'consumer' | 'admin' | 'owner';

const App: React.FC = () => {
  // --- Global States ---
  const [partners, setPartners] = useState<PartnerStore[]>(() => {
    try {
      const saved = localStorage.getItem('upfamily_banchan_db');
      return saved ? JSON.parse(saved) : INITIAL_PARTNERS;
    } catch {
      return INITIAL_PARTNERS;
    }
  });

  // Auth State
  const [userRole, setUserRole] = useState<UserRole>('consumer');
  const [loggedInStoreId, setLoggedInStoreId] = useState<string | null>(null); // For Owners

  // View State
  const [view, setView] = useState<'home' | 'detail' | 'dashboard' | 'orderSuccess'>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPartner, setSelectedPartner] = useState<PartnerStore | null>(null);
  
  // Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Login Modal State
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginTab, setLoginTab] = useState<'owner' | 'admin'>('owner');
  const [loginIdInput, setLoginIdInput] = useState(''); // Store ID selection
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Edit/Add Modal State (Shared for Admin & Owner)
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<PartnerStore>>({});
  const [isCopied, setIsCopied] = useState(false);

  // --- Effects ---
  useEffect(() => {
    localStorage.setItem('upfamily_banchan_db', JSON.stringify(partners));
  }, [partners]);

  // --- Helpers ---
  const getFilteredPartners = () => {
    if (!searchQuery.trim()) return partners;
    const q = searchQuery.toLowerCase();
    return partners.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.tags.some(t => t.toLowerCase().includes(q)) ||
      p.menuList.some(m => m.name.toLowerCase().includes(q)) ||
      p.location.toLowerCase().includes(q)
    );
  };

  const filteredPartners = getFilteredPartners();
  const cartTotal = cart.reduce((sum, item) => sum + (item.menu.price * item.quantity), 0);

  // --- Cart Actions ---
  const addToCart = (menu: MenuItem) => {
    if (!selectedPartner) return;
    if (cart.length > 0 && cart[0].storeId !== selectedPartner.id) {
      if (window.confirm('다른 가게의 메뉴가 장바구니에 있습니다. 비우고 새로 담으시겠습니까?')) {
        setCart([{ storeId: selectedPartner.id, menu, quantity: 1 }]);
      }
      return;
    }
    setCart(prev => {
      const existing = prev.find(item => item.menu.id === menu.id);
      if (existing) {
        return prev.map(item => item.menu.id === menu.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { storeId: selectedPartner.id, menu, quantity: 1 }];
    });
  };

  const removeFromCart = (menuId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.menu.id === menuId);
      if (existing && existing.quantity > 1) {
        return prev.map(item => item.menu.id === menuId ? { ...item, quantity: item.quantity - 1 } : item);
      }
      return prev.filter(item => item.menu.id !== menuId);
    });
  };

  const handleOrder = () => {
    if (cart.length === 0) return;
    const storeId = cart[0].storeId;
    const totalAmount = cartTotal;

    // Simulate Payment & Revenue Update
    setPartners(prev => prev.map(p => {
      if (p.id === storeId) {
        return { ...p, revenue: (p.revenue || 0) + totalAmount };
      }
      return p;
    }));

    setCart([]);
    setIsCartOpen(false);
    setView('orderSuccess');
  };

  // --- Auth Actions ---
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (loginTab === 'admin') {
      if (loginPassword === 'admin123') { // Hardcoded Admin Password
        setUserRole('admin');
        setLoggedInStoreId(null);
        setShowLoginModal(false);
        setView('dashboard');
        setLoginPassword('');
      } else {
        setLoginError('관리자 비밀번호가 일치하지 않습니다.');
      }
    } else {
      // Owner Login
      const store = partners.find(p => p.id === loginIdInput);
      if (store && store.password === loginPassword) {
        setUserRole('owner');
        setLoggedInStoreId(store.id);
        setShowLoginModal(false);
        setView('dashboard');
        setLoginPassword('');
        setLoginIdInput('');
      } else {
        setLoginError('매장 선택이 잘못되었거나 비밀번호가 일치하지 않습니다.');
      }
    }
  };

  const handleLogout = () => {
    setUserRole('consumer');
    setLoggedInStoreId(null);
    setView('home');
  };

  // --- CRUD Actions ---
  const handleDeleteStore = (id: string) => {
    if (window.confirm('정말 이 매장을 삭제하시겠습니까? (복구 불가)')) {
      setPartners(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleEditStart = (partner?: PartnerStore) => {
    if (partner) {
      setEditForm(JSON.parse(JSON.stringify(partner)));
    } else {
      // New Store
      setEditForm({
        id: '',
        name: '',
        description: '',
        location: '',
        password: '1234', 
        tags: [],
        menuList: [],
        rating: 5.0,
        imageUrl: '',
        revenue: 0
      });
    }
    setIsEditing(true);
  };

  const handleSaveStore = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editForm.name) {
      alert('매장명은 필수입니다.');
      return;
    }

    const menus = editForm.menuList && editForm.menuList.length > 0 
      ? editForm.menuList 
      : [{ id: Date.now().toString(), name: '대표 메뉴', price: 10000, soldOut: false }];

    const newStore: PartnerStore = {
      id: editForm.id || Date.now().toString(),
      name: editForm.name!,
      description: editForm.description || '',
      password: editForm.password || '1234',
      location: editForm.location!,
      tags: typeof editForm.tags === 'string' ? (editForm.tags as string).split(',').map((t:string) => t.trim()) : (editForm.tags || []),
      menuList: menus,
      rating: Number(editForm.rating) || 5.0,
      imageUrl: editForm.imageUrl || 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1000&auto=format&fit=crop',
      revenue: editForm.revenue || 0
    };

    if (editForm.id) {
      setPartners(prev => prev.map(p => p.id === newStore.id ? newStore : p));
    } else {
      setPartners(prev => [newStore, ...prev]);
    }
    
    setIsEditing(false);
    setEditForm({});
  };

  const handleMenuChange = (index: number, field: keyof MenuItem, value: any) => {
    if (!editForm.menuList) return;
    const newMenus = [...editForm.menuList];
    newMenus[index] = { ...newMenus[index], [field]: value };
    setEditForm({ ...editForm, menuList: newMenus });
  };

  const addMenuField = () => {
    const newMenu: MenuItem = { id: Date.now().toString(), name: '', price: 0, soldOut: false };
    setEditForm({ ...editForm, menuList: [...(editForm.menuList || []), newMenu] });
  };

  const removeMenuField = (index: number) => {
    if (!editForm.menuList) return;
    const newMenus = editForm.menuList.filter((_, i) => i !== index);
    setEditForm({ ...editForm, menuList: newMenus });
  };

  const handleExportData = () => {
    const dataStr = JSON.stringify(partners, null, 2);
    navigator.clipboard.writeText(dataStr).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
      alert("전체 데이터가 복사되었습니다. 개발자에게 전달하여 배포에 반영하세요.");
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 pb-20 md:pb-0 font-sans">
      
      {/* --- Auth Modal (Login) --- */}
      {showLoginModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden">
            <div className="flex border-b border-slate-100">
              <button 
                onClick={() => { setLoginTab('owner'); setLoginError(''); }}
                className={`flex-1 py-4 text-sm font-bold transition-colors ${loginTab === 'owner' ? 'bg-white text-orange-500 border-b-2 border-orange-500' : 'bg-slate-50 text-slate-400'}`}
              >
                점주(사장님) 로그인
              </button>
              <button 
                onClick={() => { setLoginTab('admin'); setLoginError(''); }}
                className={`flex-1 py-4 text-sm font-bold transition-colors ${loginTab === 'admin' ? 'bg-white text-slate-800 border-b-2 border-slate-800' : 'bg-slate-50 text-slate-400'}`}
              >
                관리자 로그인
              </button>
            </div>

            <div className="p-6 relative">
              <button onClick={() => setShowLoginModal(false)} className="absolute top-4 right-4 text-slate-300 hover:text-slate-500"><X size={20}/></button>
              
              <div className="text-center mb-6">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 ${loginTab === 'admin' ? 'bg-slate-100 text-slate-600' : 'bg-orange-100 text-orange-500'}`}>
                  {loginTab === 'admin' ? <Settings2 size={24}/> : <StoreIcon size={24}/>}
                </div>
                <h3 className="font-bold text-lg">{loginTab === 'admin' ? '플랫폼 관리자' : '반찬가게 사장님'}</h3>
                <p className="text-xs text-slate-400 mt-1">
                  {loginTab === 'admin' ? '전체 시스템 및 입점 매장을 관리합니다.' : '내 매장의 메뉴와 매출을 관리합니다.'}
                </p>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-3">
                {loginTab === 'owner' && (
                  <select 
                    value={loginIdInput}
                    onChange={(e) => setLoginIdInput(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500 text-sm"
                    required
                  >
                    <option value="">매장을 선택해주세요</option>
                    {partners.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                )}
                
                <input 
                  type="password" 
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="비밀번호 입력"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500 text-sm"
                  required
                />
                
                {loginError && <p className="text-red-500 text-xs text-center font-medium">{loginError}</p>}
                
                {loginTab === 'admin' ? (
                  <button type="submit" className="w-full bg-slate-800 text-white font-bold py-3.5 rounded-xl hover:bg-slate-700 transition-colors">
                    관리자 접속
                  </button>
                ) : (
                  <button type="submit" className="w-full bg-orange-500 text-white font-bold py-3.5 rounded-xl hover:bg-orange-600 transition-colors">
                    사장님 접속
                  </button>
                )}
              </form>
              
              <div className="mt-4 text-center">
                 <p className="text-[10px] text-slate-400">
                   * 초기 비밀번호: <span className="font-mono bg-slate-100 px-1 rounded">1234</span> (관리자: <span className="font-mono bg-slate-100 px-1 rounded">admin123</span>)
                 </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- Edit/Add Modal --- */}
      {isEditing && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-lg p-6 shadow-2xl h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Edit2 size={18} className="text-orange-500"/>
                {editForm.id ? '정보 수정' : '새 매장 등록'}
              </h3>
              <button onClick={() => setIsEditing(false)} className="bg-slate-100 p-2 rounded-full"><X size={20}/></button>
            </div>
            <form onSubmit={handleSaveStore} className="space-y-4">
              <div className="space-y-3">
                <input required value={editForm.name || ''} onChange={e => setEditForm({...editForm, name: e.target.value})} className="w-full border p-3 rounded-xl" placeholder="매장명" />
                <textarea value={editForm.description || ''} onChange={e => setEditForm({...editForm, description: e.target.value})} className="w-full border p-3 rounded-xl h-20 resize-none" placeholder="매장 소개" />
                <input value={editForm.location || ''} onChange={e => setEditForm({...editForm, location: e.target.value})} className="w-full border p-3 rounded-xl" placeholder="매장 위치" />
                {(userRole === 'admin' || userRole === 'owner') && (
                   <div className="flex items-center gap-2">
                     <Lock size={16} className="text-slate-400"/>
                     <input value={editForm.password || ''} onChange={e => setEditForm({...editForm, password: e.target.value})} className="flex-1 border p-3 rounded-xl" placeholder="로그인 비밀번호" />
                   </div>
                )}
                <input value={editForm.imageUrl || ''} onChange={e => setEditForm({...editForm, imageUrl: e.target.value})} className="w-full border p-3 rounded-xl" placeholder="이미지 URL" />
                <input value={Array.isArray(editForm.tags) ? editForm.tags.join(', ') : editForm.tags} onChange={e => setEditForm({...editForm, tags: e.target.value})} className="w-full border p-3 rounded-xl" placeholder="태그 (쉼표 구분)" />
              </div>

              <div className="pt-4 border-t border-slate-100">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-bold text-sm text-slate-600">메뉴 관리</h4>
                  <button type="button" onClick={addMenuField} className="text-xs bg-slate-100 px-2 py-1 rounded hover:bg-slate-200">+ 메뉴 추가</button>
                </div>
                <div className="space-y-3">
                  {editForm.menuList?.map((menu, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-slate-50 p-2 rounded-lg">
                      <div className="flex-1 space-y-1">
                        <input 
                          value={menu.name} 
                          onChange={(e) => handleMenuChange(idx, 'name', e.target.value)} 
                          className="w-full text-sm border p-1 rounded" 
                          placeholder="메뉴명" 
                        />
                        <div className="flex items-center gap-2">
                          <input 
                            type="number" 
                            value={menu.price} 
                            onChange={(e) => handleMenuChange(idx, 'price', Number(e.target.value))} 
                            className="w-24 text-sm border p-1 rounded" 
                            placeholder="가격" 
                          />
                          <label className="flex items-center gap-1 text-xs text-slate-500 cursor-pointer select-none">
                            <input 
                              type="checkbox" 
                              checked={menu.soldOut} 
                              onChange={(e) => handleMenuChange(idx, 'soldOut', e.target.checked)} 
                              className="accent-red-500"
                            /> 품절
                          </label>
                        </div>
                      </div>
                      <button type="button" onClick={() => removeMenuField(idx)} className="text-red-400 p-1 hover:bg-red-50 rounded"><X size={16}/></button>
                    </div>
                  ))}
                </div>
              </div>

              <button type="submit" className="w-full bg-orange-500 text-white font-bold py-4 rounded-xl hover:bg-orange-600 mt-4">저장하기</button>
            </form>
          </div>
        </div>
      )}

      {/* --- Cart Bottom Sheet --- */}
      {isCartOpen && selectedPartner && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-t-3xl p-6 w-full max-w-md mx-auto animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-bold text-lg">{selectedPartner.name}</h3>
                <span className="text-xs text-slate-500">포장 주문 장바구니</span>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="text-slate-400"><X size={24}/></button>
            </div>

            {cart.length === 0 ? (
              <div className="text-center py-10 text-slate-400">장바구니가 비어있습니다.</div>
            ) : (
              <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-2">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <div>
                      <div className="font-medium text-slate-800">{item.menu.name}</div>
                      <div className="text-sm text-slate-500">{item.menu.price.toLocaleString()}원</div>
                    </div>
                    <div className="flex items-center gap-3 bg-slate-100 rounded-lg p-1">
                      <button onClick={() => removeFromCart(item.menu.id)} className="w-7 h-7 flex items-center justify-center bg-white rounded shadow-sm text-slate-600"><Minus size={14}/></button>
                      <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                      <button onClick={() => addToCart(item.menu)} className="w-7 h-7 flex items-center justify-center bg-white rounded shadow-sm text-slate-600"><Plus size={14}/></button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-slate-100 space-y-4">
              <div className="flex justify-between items-center text-lg font-bold">
                <span>총 결제금액</span>
                <span className="text-orange-500">{cartTotal.toLocaleString()}원</span>
              </div>
              <button 
                onClick={handleOrder}
                disabled={cart.length === 0}
                className="w-full bg-orange-500 disabled:bg-slate-300 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-orange-600 transition-colors"
              >
                {cart.length === 0 ? '메뉴를 담아주세요' : `${cartTotal.toLocaleString()}원 포장 주문하기`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- Header --- */}
      <header className={`sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex items-center justify-between`}>
        <div className="flex items-center gap-2" onClick={() => { 
          if(userRole === 'consumer') { setView('home'); setSearchQuery(''); }
        }}>
          <div className={`${userRole === 'admin' ? 'bg-slate-800' : 'bg-orange-500'} p-2 rounded-xl text-white shadow-lg`}>
            {userRole === 'admin' ? <Settings2 size={20} /> : <ShoppingBag size={20} />}
          </div>
          <div className="flex flex-col leading-none">
            <h1 className="font-bold text-lg tracking-tight text-slate-800">업패밀리 반찬</h1>
            <span className="text-[10px] font-bold text-slate-400">
              {userRole === 'admin' ? '관리자 모드' : userRole === 'owner' ? '사장님 모드' : '포장 주문'}
            </span>
          </div>
        </div>
        
        {userRole === 'consumer' ? (
          <button 
            onClick={() => setShowLoginModal(true)} 
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-full text-xs font-bold text-slate-600 transition-colors"
          >
            <User size={14} /> 로그인
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 hidden sm:inline">
              {userRole === 'owner' ? partners.find(p => p.id === loggedInStoreId)?.name : '최고 관리자'}님
            </span>
            <button 
              onClick={handleLogout} 
              className="p-2 bg-slate-100 rounded-full text-slate-500 hover:bg-slate-200"
              title="로그아웃"
            >
              <LogOut size={16} />
            </button>
          </div>
        )}
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full p-4 overflow-x-hidden">
        
        {/* VIEW: CONSUMER HOME */}
        {view === 'home' && userRole === 'consumer' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="relative group">
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="오늘 저녁 반찬 뭐 먹지?"
                className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-4 focus:ring-orange-50 transition-all text-slate-700 font-medium shadow-sm"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              {searchQuery && <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300"><X size={18} /></button>}
            </div>

            <div className="bg-orange-500 rounded-3xl p-6 text-white shadow-lg shadow-orange-200 relative overflow-hidden">
               <div className="relative z-10">
                 <h2 className="text-2xl font-bold mb-1">퇴근길 10분 컷!</h2>
                 <p className="text-orange-100 text-sm">미리 포장 주문하고 기다림 없이 픽업하세요.</p>
               </div>
               <ShoppingBag className="absolute -right-4 -bottom-4 text-orange-400/50 w-32 h-32 transform rotate-12" />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between px-1">
                <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                  <MapPin size={18} className="text-orange-500" />
                  내 주변 맛집
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredPartners.map((partner) => (
                  <div 
                    key={partner.id} 
                    onClick={() => { setSelectedPartner(partner); setView('detail'); window.scrollTo(0,0); }}
                    className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-xl transition-all cursor-pointer active:scale-[0.98]"
                  >
                    <div className="h-40 bg-slate-200 relative">
                      {partner.imageUrl ? (
                        <img src={partner.imageUrl} alt={partner.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-400"><StoreIcon size={32} /></div>
                      )}
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur text-slate-800 px-2 py-1 rounded-lg text-[10px] font-bold shadow-sm">
                        픽업가능
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-lg text-slate-800 truncate">{partner.name}</h4>
                        <div className="flex items-center gap-1 text-amber-500 font-bold text-sm"><Star size={14} fill="currentColor" /> {partner.rating}</div>
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-1 mb-3">{partner.description}</p>
                      <div className="flex gap-2 overflow-hidden">
                        {partner.menuList.slice(0, 2).map(m => (
                          <span key={m.id} className="text-[10px] bg-slate-50 px-2 py-1 rounded text-slate-600 truncate">{m.name}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* VIEW: CONSUMER STORE DETAIL */}
        {view === 'detail' && selectedPartner && userRole === 'consumer' && (
          <div className="animate-in fade-in duration-500 pb-20">
             <div className="relative -mx-4 -mt-4 mb-6">
              <div className="h-64 w-full bg-slate-200">
                <img src={selectedPartner.imageUrl || ''} className="w-full h-full object-cover" alt="" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
              <button onClick={() => setView('home')} className="absolute top-4 left-4 bg-white/20 backdrop-blur p-2 rounded-full text-white"><ArrowLeft size={24}/></button>
              
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h2 className="text-3xl font-bold mb-2">{selectedPartner.name}</h2>
                <div className="flex items-center gap-3 text-sm font-medium opacity-90">
                  <span className="flex items-center gap-1"><Star size={16} fill="white"/> {selectedPartner.rating}</span>
                  <span>•</span>
                  <span>{selectedPartner.tags[0]}</span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex gap-2 p-1">
                 <button className="flex-1 py-3 rounded-xl border border-slate-200 font-bold text-slate-600 flex justify-center items-center gap-2"><Phone size={16}/> 전화</button>
                 <button className="flex-1 py-3 rounded-xl border border-slate-200 font-bold text-slate-600 flex justify-center items-center gap-2"><Heart size={16}/> 찜</button>
                 <button className="flex-1 py-3 rounded-xl border border-slate-200 font-bold text-slate-600 flex justify-center items-center gap-2"><Share2 size={16}/> 공유</button>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-4 px-1">메뉴 <span className="text-orange-500">{selectedPartner.menuList.length}</span></h3>
                <div className="space-y-3">
                  {selectedPartner.menuList.map((menu) => (
                    <div key={menu.id} className={`flex justify-between items-center p-4 rounded-2xl border ${menu.soldOut ? 'bg-slate-50 border-slate-100 opacity-60' : 'bg-white border-slate-100 shadow-sm'}`}>
                      <div className="flex-1 pr-4">
                        <h4 className="font-bold text-slate-800 text-lg mb-1">{menu.name}</h4>
                        <p className="text-slate-600 font-medium">{menu.price.toLocaleString()}원</p>
                        {menu.soldOut && <span className="text-xs text-red-500 font-bold mt-1 inline-block">품절</span>}
                      </div>
                      <button 
                        onClick={() => !menu.soldOut && addToCart(menu)}
                        disabled={menu.soldOut}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${menu.soldOut ? 'bg-slate-200 text-slate-400' : 'bg-orange-100 text-orange-600 hover:bg-orange-500 hover:text-white'}`}
                      >
                        <Plus size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {cart.length > 0 && (
              <div className="fixed bottom-6 left-6 right-6 z-30">
                <button 
                  onClick={() => setIsCartOpen(true)}
                  className="w-full bg-orange-500 text-white p-4 rounded-2xl shadow-xl shadow-orange-500/30 flex justify-between items-center font-bold text-lg animate-in slide-in-from-bottom-10"
                >
                  <div className="flex items-center gap-3">
                    <span className="bg-white/20 w-8 h-8 rounded-full flex items-center justify-center text-sm">{cart.reduce((a,b)=>a+b.quantity,0)}</span>
                    <span>장바구니 보기</span>
                  </div>
                  <span>{cartTotal.toLocaleString()}원</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* VIEW: ORDER SUCCESS */}
        {view === 'orderSuccess' && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 animate-in zoom-in-50 duration-500">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-4">
              <Check size={48} strokeWidth={3} />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-800 mb-2">포장 주문 완료!</h2>
              <p className="text-slate-500">가게에서 주문을 확인하고 있습니다.</p>
              <p className="text-orange-500 font-bold mt-1">예상 픽업 시간: 15분 뒤</p>
            </div>
            <button onClick={() => setView('home')} className="w-full max-w-sm bg-slate-800 text-white py-4 rounded-xl font-bold">
              홈으로 돌아가기
            </button>
          </div>
        )}

        {/* VIEW: ADMIN DASHBOARD */}
        {view === 'dashboard' && userRole === 'admin' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800 text-white p-5 rounded-2xl shadow-lg">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-2 uppercase tracking-wider font-bold">
                   총 거래액
                </div>
                <div className="text-2xl font-bold">
                  {partners.reduce((sum, p) => sum + (p.revenue || 0), 0).toLocaleString()}원
                </div>
              </div>
              <div className="bg-blue-600 text-white p-5 rounded-2xl shadow-lg">
                <div className="flex items-center gap-2 text-blue-200 text-xs mb-2 uppercase tracking-wider font-bold">
                   플랫폼 수익 (10%)
                </div>
                <div className="text-2xl font-bold">
                  {Math.floor(partners.reduce((sum, p) => sum + (p.revenue || 0), 0) * 0.1).toLocaleString()}원
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">입점 매장 관리</h2>
                  <p className="text-slate-400 text-sm mt-1">등록된 매장: {partners.length}개</p>
                </div>
                <button 
                  onClick={() => handleEditStart()}
                  className="bg-slate-800 text-white px-4 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-700 shadow-lg"
                >
                  <Plus size={18} />
                  매장 추가
                </button>
              </div>
              
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                <div className="text-sm">
                  <p className="font-bold text-slate-700">전체 데이터 백업</p>
                  <p className="text-xs text-slate-400">Vercel 배포 업데이트용 JSON</p>
                </div>
                <button 
                  onClick={handleExportData}
                  className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${isCopied ? 'bg-green-500 text-white' : 'bg-white border text-slate-800'}`}
                >
                  {isCopied ? <Check size={14} /> : <Copy size={14} />}
                  JSON 복사
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {partners.map(partner => (
                <div key={partner.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex justify-between items-start">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                        {partner.imageUrl ? <img src={partner.imageUrl} className="w-full h-full object-cover rounded-lg" alt=""/> : <StoreIcon size={20} className="text-slate-300"/>}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800">{partner.name}</h4>
                        <div className="text-xs text-slate-500 mt-1">
                          PW: {partner.password} | 매출: {(partner.revenue || 0).toLocaleString()}원
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleEditStart(partner)} className="p-2 bg-slate-100 rounded-lg hover:bg-slate-200 text-slate-600"><Edit2 size={16} /></button>
                      <button onClick={() => handleDeleteStore(partner.id)} className="p-2 bg-red-50 rounded-lg hover:bg-red-100 text-red-500"><Trash2 size={16} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW: OWNER DASHBOARD */}
        {view === 'dashboard' && userRole === 'owner' && (() => {
           const myStore = partners.find(p => p.id === loggedInStoreId);
           if (!myStore) return <div className="text-center py-10">매장 정보를 찾을 수 없습니다.</div>;
           
           return (
             <div className="space-y-6 animate-in fade-in duration-500">
               <div className="bg-orange-500 text-white p-6 rounded-3xl shadow-lg shadow-orange-200">
                 <div className="flex items-center justify-between mb-6">
                   <h2 className="text-xl font-bold flex items-center gap-2">
                     <Building2 size={24} className="text-orange-200"/>
                     {myStore.name}
                   </h2>
                   <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm">사장님 환영합니다</span>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-8 border-t border-white/20 pt-6">
                    <div>
                      <div className="text-orange-100 text-xs font-bold mb-1">누적 매출액</div>
                      <div className="text-3xl font-bold tracking-tight">{(myStore.revenue || 0).toLocaleString()}원</div>
                    </div>
                    <div>
                      <div className="text-orange-100 text-xs font-bold mb-1">판매 메뉴</div>
                      <div className="text-3xl font-bold tracking-tight">{myStore.menuList.length}개</div>
                    </div>
                 </div>
               </div>

               <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                 <div className="flex items-center justify-between">
                   <h3 className="font-bold text-lg">내 가게 관리</h3>
                   <button 
                     onClick={() => handleEditStart(myStore)}
                     className="bg-orange-50 text-orange-600 px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-orange-100 border border-orange-100"
                   >
                     <Edit2 size={16} />
                     정보/메뉴 수정
                   </button>
                 </div>
                 
                 <div className="space-y-3">
                    <p className="text-sm text-slate-500 font-bold">현재 메뉴 현황</p>
                    {myStore.menuList.map((menu, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${menu.soldOut ? 'bg-red-400' : 'bg-green-400'}`}></div>
                          <div>
                            <div className={`font-bold text-sm ${menu.soldOut ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{menu.name}</div>
                            <div className="text-xs text-slate-400">{menu.price.toLocaleString()}원</div>
                          </div>
                        </div>
                        {menu.soldOut && <span className="text-[10px] bg-red-100 text-red-500 px-2 py-1 rounded font-bold">품절</span>}
                      </div>
                    ))}
                 </div>
               </div>
             </div>
           );
        })()}

      </main>
    </div>
  );
};

export default App;
