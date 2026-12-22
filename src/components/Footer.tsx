import { siteConfig } from '../data/siteConfig';
import { IsuArtwork, MASTHEAD_ID } from './GeometricMasthead';

interface FooterProps {
  onNavigate: (targetId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="footer">
      <div className="footer-line">
        <p>{siteConfig.copyright}</p>
        <button type="button" className="text-link" onClick={() => onNavigate(MASTHEAD_ID)}>
          맨 위로 ↑
        </button>
      </div>
      <IsuArtwork className="footer-art" />
    </footer>
  );
}
