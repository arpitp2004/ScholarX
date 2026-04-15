import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest pt-20 pb-12 px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-2">
          <Link to="/" className="text-2xl font-extrabold text-scholrx-navy tracking-tighter mb-6 block">
            ScholrX
          </Link>
          <p className="text-on-surface-variant max-w-xs leading-relaxed">
            The modern standard for academic performance curation and record verification.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-on-surface mb-6">Navigation</h4>
          <ul className="space-y-4 text-on-surface-variant font-medium">
            <li><Link className="hover:text-primary transition-colors" to="/">Overview</Link></li>
            <li><Link className="hover:text-primary transition-colors" to="/student/spi">Analytics</Link></li>
            <li><Link className="hover:text-primary transition-colors" to="/student/upload">Records</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-on-surface mb-6">Support</h4>
          <ul className="space-y-4 text-on-surface-variant font-medium">
            <li><a className="hover:text-primary transition-colors" href="#">Help Center</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-12 ghost-border-bottom flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-on-surface-variant text-sm">© 2024 ScholrX Academic Curator. All rights reserved.</p>
        <div className="flex items-center gap-6 text-on-surface-variant">
          <span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">language</span>
          <span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">share</span>
        </div>
      </div>
    </footer>
  );
}
