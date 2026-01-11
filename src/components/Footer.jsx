import React from 'react';
import { Heart, Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <h3>ShopHub</h3>
            <p>A melhor loja online para encontrar produtos de qualidade com os melhores preços.</p>
            <div className="footer-social">
              <a href="#" title="GitHub" className="social-icon">
                <Github size={20} />
              </a>
              <a href="#" title="LinkedIn" className="social-icon">
                <Linkedin size={20} />
              </a>
              <a href="#" title="Twitter" className="social-icon">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Informações</h4>
            <div className="footer-links">
              <a href="#about" className="footer-link">Sobre Nós</a>
              <a href="#blog" className="footer-link">Blog</a>
              <a href="#contact" className="footer-link">Contato</a>
              <a href="#faq" className="footer-link">FAQ</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Políticas</h4>
            <div className="footer-links">
              <a href="#privacy" className="footer-link">Privacidade</a>
              <a href="#terms" className="footer-link">Termos</a>
              <a href="#shipping" className="footer-link">Envio</a>
              <a href="#returns" className="footer-link">Devoluções</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Atendimento</h4>
            <div className="footer-links">
              <a href="mailto:suporte@shophub.com" className="footer-link">suporte@shophub.com</a>
              <a href="tel:+351912345678" className="footer-link">+351 91 234 5678</a>
              <a href="#chat" className="footer-link">Chat ao Vivo</a>
              <a href="#tickets" className="footer-link">Tickets de Suporte</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 ShopHub. Todos os direitos reservados.</p>
          <p>Desenvolvido com <Heart size={16} style={{ display: 'inline', marginRight: '0.25rem', marginLeft: '0.25rem' }} /> usando React e Vite</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
