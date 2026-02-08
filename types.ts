// ============ 동업 파트너 타입 ============
export type PostType = 'OFFER' | 'SEEKING';

export interface Post {
    id: string;
    type: PostType;
    title: string;
    author: string;
    content: string;
    date: string;
    views: number;
    category: string;
    location: string;
    deposit?: number;
    rightsMoney?: number;
    monthlySalary?: number;
    equityOffered?: number;
    specialty?: string;
    experience?: string;
}

export type UserRole = 'OWNER' | 'PARTNER';

export interface User {
    name: string;
    role: UserRole;
    isVerified: boolean;
    isSubscribed: boolean;
    agreedToTerms: boolean;
    phone: string;
    email: string;
    address: string;
    shopName?: string;
    businessNumber?: string;
    specialty?: string;
    experience?: string;
    isAdmin?: boolean;
}

export enum AppView {
    LOGIN = 'LOGIN',
    LIST = 'LIST',
    DETAIL = 'DETAIL',
    WRITE = 'WRITE',
    EDIT = 'EDIT',
    CHAT = 'CHAT'
}

export type PostFilter = 'OFFER' | 'SEEKING';

// ============ 업패밀리 반찬 타입 ============
export interface MenuItem {
    id: string;
    name: string;
    price: number;
    imageUrl?: string;
    soldOut: boolean;
}

export interface PartnerStore {
    id: string;
    name: string;
    description: string;
    password?: string;
    imageUrl?: string;
    imagePrompt?: string;
    tags: string[];
    rating: number;
    location: string;
    menuList: MenuItem[];
    revenue: number;
}

// ============ 통합 앱 타입 ============
export type MainTab = 'dongup' | 'banchan';
