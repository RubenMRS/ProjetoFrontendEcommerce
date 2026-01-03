import React from 'react';
import { Heart, Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>ShopHub</h3>
          <p>A melhor loja online para encontrar produtos de qualidade com os melhores preços.</p>
          <div className="social-links">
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
          <ul>
            <li><a href="#about">Sobre Nós</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#contact">Contato</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Políticas</h4>
          <ul>
            <li><a href="#privacy">Privacidade</a></li>
            <li><a href="#terms">Termos</a></li>
            <li><a href="#shipping">Envio</a></li>
            <li><a href="#returns">Devoluções</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Atendimento</h4>
          <ul>
            <li><a href="mailto:suporte@shophub.com">suporte@shophub.com</a></li>
            <li><a href="tel:+351912345678">+351 91 234 5678</a></li>
            <li><a href="#chat">Chat ao Vivo</a></li>
            <li><a href="#tickets">Tickets de Suporte</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 ShopHub. Todos os direitos reservados.</p>
        <p>Desenvolvido com <Heart size={16} style={{ display: 'inline', marginRight: '0.25rem', marginLeft: '0.25rem' }} /> usando React e Vite</p>
      </div>
    </footer>
  );
};

export default Footer;
