import { useState } from 'react';
import type { CategoryType, TabType, TravelRecord } from '../types';
import { mockTravelRecords } from '../data/mockData';
import BottomNavigation from '../components/BottomNavigation';

function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [selectedTab, setSelectedTab] = useState<TabType>('recommended');
  const [records, setRecords] = useState<TravelRecord[]>(mockTravelRecords);

  const categories = [
    { key: 'all' as CategoryType, label: '全部' },
    { key: 'food' as CategoryType, label: '美食' },
    { key: 'scenery' as CategoryType, label: '风景' },
    { key: 'culture' as CategoryType, label: '文化' }
  ];

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         record.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || record.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleLike = (recordId: string) => {
    setRecords(prev => prev.map(record => {
      if (record.id === recordId) {
        return {
          ...record,
          isLiked: !record.isLiked,
          likes: record.isLiked ? record.likes - 1 : record.likes + 1
        };
      }
      return record;
    }));
  };

  return (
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
          {/* Search Bar */}
          <div className="relative mb-4">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input text-sm w-full h-12 pr-4 pl-12 outline-none border-none rounded-lg font-normal"
              style={{ backgroundColor: 'rgba(241, 245, 249, 1)', color: 'rgba(30, 41, 59, 1)' }}
              placeholder="搜索旅游记录..."
            />
            <div className="flex absolute left-4 top-1/2 transform -translate-y-1/2 justify-center items-center w-5 h-5">
              <i className="fas fa-search" style={{ color: 'rgba(148, 163, 184, 1)' }}></i>
            </div>
          </div>

          {/* Category Filter Buttons */}
          <div className="flex gap-2 mb-4">
            {categories.map(category => (
              <button 
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                className={`text-sm pt-2 pr-4 pb-2 pl-4 rounded-lg font-medium ${
                  selectedCategory === category.key 
                    ? 'text-white' 
                    : 'text-gray-600'
                }`}
                style={{
                  backgroundColor: selectedCategory === category.key 
                    ? 'rgba(45, 212, 191, 1)' 
                    : 'rgba(241, 245, 249, 1)',
                  color: selectedCategory === category.key 
                    ? 'rgba(255, 255, 255, 1)' 
                    : 'rgba(100, 116, 139, 1)'
                }}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Recommended/Popular Toggle */}
          <div className="flex">
            <button 
              onClick={() => setSelectedTab('recommended')}
              className={`text-sm text-center grow shrink pt-3 pb-3 border-b-2 font-medium`}
              style={{
                color: selectedTab === 'recommended' ? 'rgba(45, 212, 191, 1)' : 'rgba(100, 116, 139, 1)',
                borderBottomColor: selectedTab === 'recommended' ? 'rgba(45, 212, 191, 1)' : 'transparent'
              }}
            >
              推荐
            </button>
            <button 
              onClick={() => setSelectedTab('popular')}
              className={`text-sm text-center grow shrink pt-3 pb-3 border-b-2 font-medium`}
              style={{
                color: selectedTab === 'popular' ? 'rgba(45, 212, 191, 1)' : 'rgba(100, 116, 139, 1)',
                borderBottomColor: selectedTab === 'popular' ? 'rgba(45, 212, 191, 1)' : 'transparent'
              }}
            >
              热门
            </button>
          </div>
        </header>

        {/* Main Content - Travel Records Feed */}
        <main className="grow shrink pr-6 pl-6">
          {filteredRecords.map(record => (
            <div key={record.id} className="overflow-hidden mb-6 rounded-2xl shadow-md" style={{ backgroundColor: 'rgba(255, 255, 255, 1)', boxShadow: '0 4px 16px rgba(30, 41, 59, 0.07)' }}>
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
                  <img 
                    src={record.author.avatar}
                    alt={record.author.name}
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  <span className="text-xs ml-2 font-normal" style={{ color: 'rgba(100, 116, 139, 1)' }}>
                    {record.author.name}
                  </span>
                  <div className="flex justify-center items-center w-3 h-3 ml-2">
                    <i className="fas fa-map-marker-alt text-xs" style={{ color: 'rgba(148, 163, 184, 1)' }}></i>
                  </div>
                  <span className="text-xs ml-1 font-normal" style={{ color: 'rgba(100, 116, 139, 1)' }}>
                    {record.location}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <button 
                    className="flex items-center gap-1"
                    onClick={() => toggleLike(record.id)}
                  >
                    <div className="flex justify-center items-center w-4 h-4">
                      <i 
                        className={`text-sm ${record.isLiked ? 'fas fa-heart' : 'far fa-heart'}`}
                        style={{ color: record.isLiked ? 'rgba(45, 212, 191, 1)' : 'rgba(148, 163, 184, 1)' }}
                      ></i>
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
        </main>
      </div>

      <BottomNavigation />
    </div>
  );
}

export default Home;