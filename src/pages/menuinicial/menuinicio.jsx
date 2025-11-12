import './menuinicio.css';
import Home from '../../Home.jsx';
import Login from '../../Login.jsx';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.jpg';

const MenuInicio = () => {
    return (
      <div className="header">
        <div className="menu">
          <div className="divimg">
            <Link to="/Home">
              <img src={logo} alt="Logo" />
            </Link>
          </div>
          <div className="componentes">
            <Link to="/Home">Sobre nós</Link>

            <div className="dropdown">
              <Link to="/Home" className="dropdown-btn">
                Pacotes
              </Link>
              <div className="dropdown-content">
                <h1>Pacotes Empresariais</h1>
                <Link to="/Home">Pacote Básico - Suporte Essencial</Link>
                <Link to="/Home">Pacote Profissional - Infraestrutura Completa</Link>
                <Link to="/Home">Pacote Premium - Segurança Avançada</Link>
                <Link to="/Home">Pacote Enterprise - Solução Corporativa</Link>
               
                <h1>Serviços Individuais</h1>
                <Link to="/Home">Consultoria em TI</Link>
                <Link to="/Home">Implementação de Sistemas</Link>
                <Link to="/Home">Auditoria de Segurança</Link>
                <Link to="/Home">Treinamento Técnico</Link>
              </div>
            </div>

            <Link to="/Home">Segmentos</Link>
            <Link to="/Home">Contato</Link>
          </div>
          <button className="btn">Entrar</button>
        </div>
      </div>
    );
};

export default MenuInicio;