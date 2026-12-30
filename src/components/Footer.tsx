import { PERSONAL_INFO } from '../constants';

const Footer = () => (
  <footer className="muted relative pb-12 pt-4 text-center text-sm">
    © {new Date().getFullYear()} {PERSONAL_INFO.name}
  </footer>
);

export default Footer;
