import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-xl">
      <div className="flex justify-between items-center px-12 h-20 w-full max-w-screen-2xl mx-auto font-headline tracking-tight">
        <Link to="/" className="text-2xl font-extrabold text-scholrx-navy tracking-tighter">
          ScholrX
        </Link>
        <Link to="/login" className="primary-gradient text-on-primary px-6 py-2.5 rounded-xl font-semibold editorial-shadow active:scale-95 transition-transform duration-200">
            Sign In
          </Link>
      </div>
    </nav>
  );
}
