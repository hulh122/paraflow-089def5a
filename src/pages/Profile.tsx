import { useState } from 'react';
import type { TravelRecord } from '../types';
import BottomNavigation from '../components/BottomNavigation';

const mockUserRecords: TravelRecord[] = [
  {
    id: '1',
    title: '樱花盛开的京都之行',
    imageUrl: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=400&h=300&fit=crop',
    author: { id: '1', name: '小雨', avatar: '' },
    location: '京都',
    category: 'scenery',
    likes: 156,
    comments: 23,
    isLiked: true,
    createdAt: '2024-03-15'
  },
  {
    id: '2',
    title: '九寨沟的碧蓝仙境',
    imageUrl: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=400&h=300&fit=crop',
    author: { id: '1', name: '小雨', avatar: '' },
    location: '四川',
    category: 'scenery',
    likes: 289,
    comments: 45,
    isLiked: true,
    createdAt: '2024-02-28'
  },
  {
    id: '3',
    title: '乌镇水乡的诗意时光',
    imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=400&h=300&fit=crop',
    author: { id: '1', name: '小雨', avatar: '' },
    location: '浙江',
    category: 'culture',
    likes: 92,
    comments: 16,
    isLiked: true,
    createdAt: '2024-01-20'
  },
  {
    id: '4',
    title: '拉萨朝圣路上的足迹',
    imageUrl: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400&h=300&fit=crop',
    author: { id: '1', name: '小雨', avatar: '' },
    location: '西藏',
    category: 'culture',
    likes: 234,
    comments: 67,
    isLiked: true,
    createdAt: '2023-12-10'
  }
];

function Profile() {
  const [activeTab, setActiveTab] = useState<'records' | 'favorites'>('records');
  const [records] = useState<TravelRecord[]>(mockUserRecords);

  const userInfo = {
    name: '小雨',
    bio: '分享生活中的美好时光',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b86106bb?w=100&h=100&fit=crop&crop=face',
    recordsCount: 128,
    followersCount: 1200,
    followingCount: 365
  };

  const formatCount = (count: number) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count.toString();
  };

  return (
    <div className="flex justify-center min-h-screen" style={{ backgroundColor: 'rgba(248, 250, 252, 1)' }}>
      <div className="font-[-apple-system,BlinkMacSystemFont,'Segoe UI'] flex relative flex-col justify-between w-[390px] min-h-[844px]" style={{ backgroundColor: 'rgba(248, 250, 252, 1)', lineHeight: '1.4' }}>
        <div>
          {/* Status Bar */}
          <div className="text-sm flex justify-between items-center h-11 pr-6 pl-6 font-medium" style={{ color: 'rgba(30, 41, 59, 1)' }}>
            <div className="time">9:41</div>
            <div className="text-xs flex gap-1.5">
              <i className="fas fa-signal-perfect"></i>
              <i className="fas fa-wifi-strong"></i>
              <i className="fas fa-battery-three-quarters"></i>
            </div>
          </div>

          {/* Header */}
          <header className="pt-6 pr-6 pb-6 pl-6">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center">
                <img 
                  src={userInfo.avatar}
                  alt={`${userInfo.name} avatar`}
                  className="w-[60px] h-[60px] rounded-full object-cover"
                />
                <div className="ml-4">
                  <h1 className="text-[20px] font-medium" style={{ color: 'rgba(30, 41, 59, 1)' }}>
                    {userInfo.name}
                  </h1>
                  <p className="text-xs font-normal" style={{ color: 'rgba(100, 116, 139, 1)' }}>
                    {userInfo.bio}
                  </p>
                </div>
              </div>
              <button className="flex justify-center items-center w-8 h-8">
                <i className="fas fa-gear" style={{ color: 'rgba(148, 163, 184, 1)' }}></i>
              </button>
            </div>

            <div className="flex gap-6 mb-4">
              <div className="flex flex-col items-center">
                <span className="text-sm font-medium" style={{ color: 'rgba(30, 41, 59, 1)' }}>
                  {userInfo.recordsCount}
                </span>
                <span className="text-xs font-normal" style={{ color: 'rgba(100, 116, 139, 1)' }}>
                  我的旅记
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-sm font-medium" style={{ color: 'rgba(30, 41, 59, 1)' }}>
                  {formatCount(userInfo.followersCount)}
                </span>
                <span className="text-xs font-normal" style={{ color: 'rgba(100, 116, 139, 1)' }}>
                  粉丝
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-sm font-medium" style={{ color: 'rgba(30, 41, 59, 1)' }}>
                  {userInfo.followingCount}
                </span>
                <span className="text-xs font-normal" style={{ color: 'rgba(100, 116, 139, 1)' }}>
                  关注
                </span>
              </div>
            </div>
          </header>

          {/* Tab Navigation */}
          <div className="pr-6 pl-6">
            <div className="flex">
              <button 
                onClick={() => setActiveTab('records')}
                className="text-sm text-center grow shrink pt-3 pb-3 border-b-2 font-medium"
                style={{
                  color: activeTab === 'records' ? 'rgba(45, 212, 191, 1)' : 'rgba(100, 116, 139, 1)',
                  borderBottomColor: activeTab === 'records' ? 'rgba(45, 212, 191, 1)' : 'transparent'
                }}
              >
                我的记录
              </button>
              <button 
                onClick={() => setActiveTab('favorites')}
                className="text-sm text-center grow shrink pt-3 pb-3 border-b-2 font-medium"
                style={{
                  color: activeTab === 'favorites' ? 'rgba(45, 212, 191, 1)' : 'rgba(100, 116, 139, 1)',
                  borderBottomColor: activeTab === 'favorites' ? 'rgba(45, 212, 191, 1)' : 'transparent'
                }}
              >
                我的收藏
              </button>
            </div>
          </div>

          {/* Main Content */}
          <main className="grow shrink pt-6 pr-6 pb-6 pl-6">
            {activeTab === 'records' ? (
              <div>
                {records.map(record => (
                  <div key={record.id} className="overflow-hidden mb-4 rounded-2xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)', boxShadow: '0 4px 16px rgba(30, 41, 59, 0.07)' }}>
                    <img 
                      src={record.imageUrl}
                      alt={record.title}
                      className="w-full h-[180px] object-cover"
                    />
                    <div className="pt-4 pr-4 pb-4 pl-4">
                      <h3 className="text-sm mb-2 font-medium" style={{ color: 'rgba(30, 41, 59, 1)' }}>
                        {record.title}
                      </h3>
                      <div className="flex items-center mb-3">
                        <div className="flex justify-center items-center w-3 h-3">
                          <i className="fas fa-map-marker-alt text-xs" style={{ color: 'rgba(148, 163, 184, 1)' }}></i>
                        </div>
                        <span className="text-xs ml-1 font-normal" style={{ color: 'rgba(100, 116, 139, 1)' }}>
                          {record.location}
                        </span>
                        <span className="text-xs ml-2 font-normal" style={{ color: 'rgba(148, 163, 184, 1)' }}>
                          {record.createdAt}
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <button className="flex items-center gap-1">
                          <div className="flex justify-center items-center w-4 h-4">
                            <i className="fas fa-heart text-sm" style={{ color: 'rgba(45, 212, 191, 1)' }}></i>
                          </div>
                          <span className="text-xs font-normal" style={{ color: 'rgba(100, 116, 139, 1)' }}>
                            {record.likes}
                          </span>
                        </button>
                        <button className="flex items-center gap-1">
                          <div className="flex justify-center items-center w-4 h-4">
                            <i className="fas fa-comment text-sm" style={{ color: 'rgba(148, 163, 184, 1)' }}></i>
                          </div>
                          <span className="text-xs font-normal" style={{ color: 'rgba(100, 116, 139, 1)' }}>
                            {record.comments}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="flex justify-center items-center w-16 h-16 mb-4 rounded-full" style={{ backgroundColor: 'rgba(241, 245, 249, 1)' }}>
                  <i className="fas fa-heart text-2xl" style={{ color: 'rgba(148, 163, 184, 1)' }}></i>
                </div>
                <p className="text-sm" style={{ color: 'rgba(100, 116, 139, 1)' }}>
                  暂无收藏内容
                </p>
              </div>
            )}
          </main>
        </div>

        <BottomNavigation />
      </div>
    </div>
  );
}

export default Profile;