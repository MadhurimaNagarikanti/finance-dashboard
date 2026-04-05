const Layout = ({ children }) => {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1559526324-4b87b5e36e44')",
      }}
    >
      {/* MAIN CARD */}
      <div className="w-full max-w-5xl bg-white/95 backdrop-blur-md rounded-xl shadow-2xl p-8">

        {children}

      </div>
    </div>
  );
};

export default Layout;