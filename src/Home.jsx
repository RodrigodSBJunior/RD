import './Home.css';
import MenuInicio from './pages/menuinicial/menuinicio.jsx';
import React, { useState, useEffect } from "react";

const HeroSlider = () => {
  const backgrounds = [
    "url('/img/bg1.jpg')",
    "url('/img/bg2.jpg')",
    "url('/img/bg3.jpg')",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % backgrounds.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="h-screen flex items-center justify-center text-white transition-all duration-700 bg-center bg-cover"
      style={{ backgroundImage: backgrounds[current] }}
    >
      <div className="text-center">
        <h1>Sua TI em boas mãos.</h1>
        <p>
          Reduza custos, ganhe eficiência e impulsione o crescimento do seu
          negócio.
        </p>
        <button className="btncontrate">
          Contrate agora
        </button>
        
        <div className="areadados">
          <div id="dado1">k</div>
          <div id="dado2">n</div>
          <div id="dado3">m</div>
        </div>
      </div>
    </div>
  );
};

const Home = () => {
  return (
    <>
      <div className="home-container">
        <MenuInicio />
      </div>
      <HeroSlider />
      {/*  Área de como funcionamos */}
      <div className="areacard">
        <div className="cards">
          <img src="" alt="" />

          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Doloremque
            soluta dicta, fugit voluptates recusandae explicabo earum.
            Dignissimos quas maxime ratione eligendi aliquid, excepturi,
            incidunt corrupti laboriosam, dolorem labore sint voluptas.
          </p>
        </div>

        <div className="cards">
          <img src="" alt="" />

          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Doloremque
            soluta dicta, fugit voluptates recusandae explicabo earum.
            Dignissimos quas maxime ratione eligendi aliquid, excepturi,
            incidunt corrupti laboriosam, dolorem labore sint voluptas.
          </p>
        </div>

        <div className="cards">
          <img src="" alt="" />

          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Doloremque
            soluta dicta, fugit voluptates recusandae explicabo earum.
            Dignissimos quas maxime ratione eligendi aliquid, excepturi,
            incidunt corrupti laboriosam, dolorem labore sint voluptas.
          </p>
        </div>
      </div>
      <div className="areacard">
        <div className="cards">
          <img src="" alt="" />

          <div className="texto">
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Doloremque soluta dicta, fugit voluptates recusandae explicabo
              earum. Dignissimos quas maxime ratione eligendi aliquid,
              excepturi, incidunt corrupti laboriosam, dolorem labore sint
              voluptas.
            </p>
          </div>
        </div>

        <div className="cards">
          <img src="" alt="" />

          <div className="texto">
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Doloremque soluta dicta, fugit voluptates recusandae explicabo
              earum. Dignissimos quas maxime ratione eligendi aliquid,
              excepturi, incidunt corrupti laboriosam, dolorem labore sint
              voluptas.
            </p>
          </div>
        </div>

        <div className="cards">
          <img src="" alt="" />

          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Doloremque
            soluta dicta, fugit voluptates recusandae explicabo earum.
            Dignissimos quas maxime ratione eligendi aliquid, excepturi,
            incidunt corrupti laboriosam, dolorem labore sint voluptas.
          </p>
        </div>
      </div>

      {/* Área de nossos diferenciais */}
      <div className="areadiferenciais">
        <div className="diferencias">
          <div className="icone"></div>
          <div className="texto-diferencial">
            <h3>Agilidade e Eficiência</h3>
            <p>
              Implementamos soluções tecnológicas que otimizam processos e
              aumentam a produtividade da sua empresa, garantindo resultados
              rápidos e eficazes.
            </p>
          </div>
        </div>

        <div className="diferencias">
          <div className="icone"></div>
          <div className="texto-diferencial">
            <h3>Segurança Garantida</h3>
            <p>
              Protegemos seus dados e sistemas com as mais avançadas tecnologias
              de segurança, oferecendo tranquilidade e confiabilidade total.
            </p>
          </div>
        </div>
      </div>

      <div className="areadiferenciais">
        <div className="diferencias">
          <div className="icone"></div>
          <div className="texto-diferencial">
            <h3>Redução de Custos</h3>
            <p>
              Nossas soluções são projetadas para maximizar o retorno sobre
              investimento, reduzindo custos operacionais e aumentando a
              lucratividade.
            </p>
          </div>
        </div>

        <div className="diferencias">
          <div className="icone"></div>
          <div className="texto-diferencial">
            <h3>Suporte Especializado</h3>
            <p>
              Contamos com uma equipe de especialistas dedicados a oferecer
              suporte técnico 24/7, garantindo que sua operação nunca pare.
            </p>
          </div>
        </div>
      </div>

      {/* Seção de Pacotes */}
      <section className="areapacotes">
        <div className="container">
          <h2 className="section-title">Nossos Pacotes</h2>

          <div className="pacotes-grid">
            <div className="pacote-card">
              <div className="pacote-header">
                <h3>Business</h3>
              </div>
              <ul className="pacote-features">
                <li>✓ Suporte remoto (15 chamados/mês)</li>
                <li>✓ Gestão de e-mails corporativos</li>
                <li>✓ Backup completo em nuvem</li>
                <li>✓ Monitoramento 24/7</li>
                <li>✓ Consultoria mensal (1h)</li>
              </ul>
              <button className="pacote-btn">Contratar</button>
            </div>

            <div className="pacote-card featured">
              <div className="badge">Mais Popular</div>
              <div className="pacote-header">
                <h3>Premium</h3>
              </div>
              <ul className="pacote-features">
                <li>✓ Suporte ilimitado</li>
                <li>✓ Gestão completa de TI</li>
                <li>✓ Segurança avançada</li>
                <li>✓ Monitoramento proativo</li>
                <li>✓ Consultoria semanal (2h)</li>
              </ul>
              <button className="pacote-btn">Contratar</button>
            </div>

            <div className="pacote-card">
              <div className="pacote-header">
                <h3>Start</h3>
              </div>
              <ul className="pacote-features">
                <li>✓ Suporte remoto (5 chamados/mês)</li>
                <li>✓ Backup básico em nuvem</li>
                <li>✓ Monitoramento de sistemas</li>
                <li>✓ Consultoria mensal (30min)</li>
              </ul>
              <button className="pacote-btn">Contratar</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;