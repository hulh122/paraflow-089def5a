import { useNavigate, useLocation } from 'react-router-dom';

function BottomNavigation() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    {
      path: '/',
      icon: 'fas fa-house',
      label: '首页',
      activeColor: 'rgba(45, 212, 191, 1)',
      inactiveColor: 'rgba(148, 163, 184, 1)'
    },
    {
      path: '/publish',
      icon: 'fas fa-plus',
      label: '发布',
      isSpecial: true
    },
    {
      path: '/profile',
      icon: 'fas fa-user',
      label: '我的',
      activeColor: 'rgba(45, 212, 191, 1)',
      inactiveColor: 'rgba(148, 163, 184, 1)'
    }
  ];

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <div className="flex flex-col mt-6">
      <nav className="flex justify-around items-center pt-6 pr-6 pb-6 pl-6" style={{ backgroundColor: 'rgba(255, 255, 255, 1)', boxShadow: '0 -2px 8px rgba(30, 41, 59, 0.05)' }}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          
          if (item.isSpecial) {
            return (
              <button 
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className="flex flex-col grow shrink items-center gap-1"
              >
                <div className="flex justify-center items-center w-12 h-12 rounded-full" style={{ backgroundColor: 'rgba(252, 211, 77, 1)' }}>
                  <div className="flex justify-center items-center w-6 h-6">
                    <i className={item.icon} style={{ color: 'rgba(30, 41, 59, 1)' }}></i>
                  </div>
                </div>
                <span className="text-xs font-normal" style={{ color: 'rgba(100, 116, 139, 1)' }}>{item.label}</span>
              </button>
            );
          }

          return (
            <button 
              key={item.path}
              onClick={() => handleNavigation(item.path)}
              className="flex flex-col grow shrink items-center gap-1"
            >
              <div className="flex justify-center items-center w-6 h-6">
                <i 
                  className={item.icon} 
                  style={{ 
                    color: isActive ? item.activeColor : item.inactiveColor 
                  }}
                ></i>
              </div>
              <span 
                className="text-xs font-normal" 
                style={{ 
                  color: isActive ? item.activeColor : 'rgba(100, 116, 139, 1)' 
                }}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
      <div className="flex justify-center items-center h-[34px]" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
        <div className="w-[134px] h-[5px] rounded" style={{ backgroundColor: 'rgba(30, 41, 59, 1)' }}></div>
      </div>
    </div>
  );
}

export default BottomNavigation;