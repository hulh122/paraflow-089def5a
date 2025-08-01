interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex justify-center min-h-screen" style={{ backgroundColor: 'rgba(248, 250, 252, 1)' }}>
      {children}
    </div>
  );
};

export default Layout;