import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Publish() {
  const navigate = useNavigate();
  const [content, setContent] = useState('');
  const [selectedLocation] = useState('北京天安门广场');
  const [selectedMusic] = useState('春天里 - 汪峰');
  const [tags, setTags] = useState(['#北京旅行', '#历史古迹']);
  const [newTag, setNewTag] = useState('');
  const [privacySetting, setPrivacySetting] = useState('public');
  const [allowComments, setAllowComments] = useState(true);
  const [allowShare, setAllowShare] = useState(true);

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const addTag = () => {
    if (newTag.trim() && !tags.includes(`#${newTag.trim()}`)) {
      setTags([...tags, `#${newTag.trim()}`]);
      setNewTag('');
    }
  };

  const handlePublish = () => {
    // 这里可以实现发布逻辑
    console.log('发布内容:', { content, selectedLocation, selectedMusic, tags, privacySetting, allowComments, allowShare });
    navigate('/');
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div className="flex justify-center min-h-screen" style={{ backgroundColor: 'rgba(248, 250, 252, 1)' }}>
      <div className="font-[-apple-system,BlinkMacSystemFont,'Segoe UI'] flex relative flex-col justify-between w-[390px] min-h-[844px]" style={{ backgroundColor: 'rgba(248, 250, 252, 1)', lineHeight: '1.4' }}>
        <div>
          {/* Status Bar */}
          <div className="text-sm flex justify-between items-center h-11 pr-6 pl-6 font-medium" style={{ backgroundColor: 'rgba(248, 250, 252, 1)', color: 'rgba(29, 41, 61, 1)' }}>
            <div className="time">9:41</div>
            <div className="text-xs flex gap-1.5">
              <i className="fas fa-signal-perfect"></i>
              <i className="fas fa-wifi-strong"></i>
              <i className="fas fa-battery-three-quarters"></i>
            </div>
          </div>

          {/* Header */}
          <header className="flex justify-between items-center h-14 pr-6 pl-6 py-1.5" style={{ backgroundColor: 'rgba(248, 250, 252, 1)' }}>
            <button 
              onClick={handleCancel}
              className="text-sm font-medium" 
              style={{ color: 'rgba(0, 213, 190, 1)' }}
            >
              取消
            </button>
            <h1 className="text-lg font-medium" style={{ color: 'rgba(29, 41, 61, 1)' }}>
              发布旅记
            </h1>
            <button 
              onClick={handlePublish}
              className="text-sm pt-2 pr-4 pb-2 pl-4 rounded-xl font-medium" 
              style={{ backgroundColor: 'rgba(0, 213, 190, 1)', color: 'rgba(255, 255, 255, 1)' }}
            >
              发布
            </button>
          </header>

          {/* Main Content */}
          <main className="flex flex-col pr-6 pl-6">
            {/* Media Upload Section */}
            <section className="mb-6">
              <div className="media-preview flex flex-col justify-center items-center min-h-[200px] pt-6 pr-6 pb-6 pl-6 rounded-2xl">
                <div className="flex justify-center items-center w-16 h-16 mb-4 rounded-2xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)', boxShadow: '0 4px 16px rgba(30, 41, 59, 0.07)' }}>
                  <i className="fas fa-camera-alt text-2xl" style={{ color: 'rgba(0, 213, 190, 1)' }}></i>
                </div>
                <p className="text-sm mb-2" style={{ color: 'rgba(98, 116, 142, 1)' }}>添加照片或视频</p>
                <p className="text-xs text-center" style={{ color: 'rgba(144, 161, 185, 1)' }}>点击上传您的旅行记录</p>
              </div>
            </section>

            {/* Content Input Section */}
            <section className="mb-6">
              <div className="pt-4 pr-4 pb-4 pl-4 rounded-2xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)', boxShadow: '0 4px 16px rgba(30, 41, 59, 0.07)' }}>
                <textarea 
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="input-textarea text-sm bg-transparent w-full min-h-[120px] outline-none" 
                  style={{ color: 'rgba(29, 41, 61, 1)' }}
                  placeholder="分享您的旅行感受..."
                />
                <div className="flex justify-between items-center mt-4 pt-4 border-t" style={{ borderColor: 'rgba(241, 245, 249, 1)' }}>
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2" style={{ color: 'rgba(98, 116, 142, 1)' }}>
                      <div className="flex justify-center items-center w-6 h-6">
                        <i className="fas fa-map-marker-alt text-sm"></i>
                      </div>
                      <span className="text-sm">位置</span>
                    </button>
                    <button className="flex items-center gap-2" style={{ color: 'rgba(98, 116, 142, 1)' }}>
                      <div className="flex justify-center items-center w-6 h-6">
                        <i className="fas fa-hashtag text-sm"></i>
                      </div>
                      <span className="text-sm">标签</span>
                    </button>
                    <button className="flex items-center gap-2" style={{ color: 'rgba(98, 116, 142, 1)' }}>
                      <div className="flex justify-center items-center w-6 h-6">
                        <i className="fas fa-music text-sm"></i>
                      </div>
                      <span className="text-sm">音乐</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Location Section */}
            <section className="mb-6">
              <div className="flex items-center gap-3 pt-4 pr-4 pb-4 pl-4 rounded-2xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)', boxShadow: '0 4px 16px rgba(30, 41, 59, 0.07)' }}>
                <div className="flex justify-center items-center w-8 h-8 rounded-xl" style={{ backgroundColor: 'rgba(0, 213, 190, 1)' }}>
                  <i className="fas fa-map-marker-alt text-sm" style={{ color: 'rgba(255, 255, 255, 1)' }}></i>
                </div>
                <div className="grow shrink">
                  <p className="text-sm font-medium" style={{ color: 'rgba(29, 41, 61, 1)' }}>{selectedLocation}</p>
                  <p className="text-xs" style={{ color: 'rgba(98, 116, 142, 1)' }}>北京市东城区</p>
                </div>
                <button style={{ color: 'rgba(144, 161, 185, 1)' }}>
                  <i className="fas fa-xmark text-sm"></i>
                </button>
              </div>
            </section>

            {/* Tags Section */}
            <section className="mb-6">
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <div key={index} className="text-xs flex items-center gap-2 py-1.5 px-3 rounded-xl" style={{ backgroundColor: 'rgba(0, 213, 190, 1)', color: 'rgba(255, 255, 255, 1)' }}>
                    <span>{tag}</span>
                    <button onClick={() => removeTag(tag)} style={{ color: 'rgba(255, 255, 255, 1)' }}>
                      <i className="fas fa-xmark text-xs"></i>
                    </button>
                  </div>
                ))}
                <div className="flex items-center gap-2">
                  <input 
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTag()}
                    className="text-xs py-1.5 px-3 rounded-xl outline-none"
                    style={{ backgroundColor: 'rgba(241, 245, 249, 1)', color: 'rgba(98, 116, 142, 1)' }}
                    placeholder="输入标签"
                  />
                  <button 
                    onClick={addTag}
                    className="text-xs py-1.5 px-3 rounded-xl" 
                    style={{ backgroundColor: 'rgba(241, 245, 249, 1)', color: 'rgba(98, 116, 142, 1)' }}
                  >
                    + 添加标签
                  </button>
                </div>
              </div>
            </section>

            {/* Music Section */}
            <section className="mb-6">
              <div className="flex items-center gap-3 pt-4 pr-4 pb-4 pl-4 rounded-2xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)', boxShadow: '0 4px 16px rgba(30, 41, 59, 0.07)' }}>
                <div className="flex justify-center items-center w-12 h-12 rounded-xl" style={{ backgroundColor: 'rgba(255, 210, 48, 1)' }}>
                  <i className="fas fa-music text-lg" style={{ color: 'rgba(29, 41, 61, 1)' }}></i>
                </div>
                <div className="grow shrink">
                  <p className="text-sm font-medium" style={{ color: 'rgba(29, 41, 61, 1)' }}>{selectedMusic}</p>
                  <p className="text-xs" style={{ color: 'rgba(98, 116, 142, 1)' }}>背景音乐</p>
                </div>
                <button style={{ color: 'rgba(144, 161, 185, 1)' }}>
                  <i className="fas fa-xmark text-sm"></i>
                </button>
              </div>
            </section>

            {/* Publish Settings Section */}
            <section className="mb-6">
              <div className="pt-4 pr-4 pb-4 pl-4 rounded-2xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)', boxShadow: '0 4px 16px rgba(30, 41, 59, 0.07)' }}>
                <h3 className="text-sm mb-4 font-medium" style={{ color: 'rgba(29, 41, 61, 1)' }}>发布设置</h3>
                
                <div className="mb-4">
                  <p className="text-sm mb-3" style={{ color: 'rgba(69, 85, 108, 1)' }}>隐私设置</p>
                  <div className="flex gap-2">
                    {[
                      { key: 'public', label: '公开' },
                      { key: 'friends', label: '好友可见' },
                      { key: 'private', label: '仅自己' }
                    ].map(option => (
                      <button 
                        key={option.key}
                        onClick={() => setPrivacySetting(option.key)}
                        className={`text-xs text-center grow shrink pt-2 pr-3 pb-2 pl-3 font-medium rounded-xl ${
                          privacySetting === option.key ? 'text-white' : ''
                        }`}
                        style={{
                          backgroundColor: privacySetting === option.key ? 'rgba(0, 213, 190, 1)' : 'rgba(241, 245, 249, 1)',
                          color: privacySetting === option.key ? 'rgba(255, 255, 255, 1)' : 'rgba(69, 85, 108, 1)'
                        }}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2 pb-2">
                  <span className="text-sm" style={{ color: 'rgba(69, 85, 108, 1)' }}>允许评论</span>
                  <div 
                    className={`flex items-center w-12 h-6 pr-1 pl-1 rounded-full cursor-pointer ${
                      allowComments ? 'justify-end' : 'justify-start'
                    }`}
                    style={{ backgroundColor: allowComments ? 'rgba(0, 213, 190, 1)' : 'rgba(203, 213, 225, 1)' }}
                    onClick={() => setAllowComments(!allowComments)}
                  >
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}></div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2 pb-2">
                  <span className="text-sm" style={{ color: 'rgba(69, 85, 108, 1)' }}>允许分享</span>
                  <div 
                    className={`flex items-center w-12 h-6 pr-1 pl-1 rounded-full cursor-pointer ${
                      allowShare ? 'justify-end' : 'justify-start'
                    }`}
                    style={{ backgroundColor: allowShare ? 'rgba(0, 213, 190, 1)' : 'rgba(203, 213, 225, 1)' }}
                    onClick={() => setAllowShare(!allowShare)}
                  >
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}></div>
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>

        {/* Bottom Indicator */}
        <div className="flex flex-col mt-6">
          <div className="flex justify-center items-center h-[34px]" style={{ backgroundColor: 'rgba(248, 250, 252, 1)' }}>
            <div className="w-[134px] h-[5px] rounded" style={{ backgroundColor: 'rgba(29, 41, 61, 1)' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Publish;