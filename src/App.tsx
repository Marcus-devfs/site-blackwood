import { Gallery } from './components/Gallery'
import { Nav } from './components/Nav'
import { release, shots, type Shot } from './content'

const imgSrc = (file: string) => `${import.meta.env.BASE_URL}images/${file}`
const year = new Date().getFullYear()

function Photo({
  shot,
  eager = false,
}: {
  shot: Shot
  eager?: boolean
}) {
  return (
    <img
      src={imgSrc(shot.file)}
      alt={shot.alt}
      width={shot.w}
      height={shot.h}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...(eager ? { fetchPriority: 'high' as const } : {})}
    />
  )
}

const pillars = [
  {
    no: '01',
    title: 'Investigação',
    text: 'Examine cenas, converse com as pessoas, leia documentos e guarde tudo no diário. Quando um depoimento não fecha, apresente a prova. A certa expõe a contradição. A errada não pune: a testemunha só diz que aquilo não prova nada.',
  },
  {
    no: '02',
    title: 'Decisões',
    text: 'Deduções e escolhas fazem parte dos casos. Em Blackwood, a forma como você conduz a apuração muda a reputação no condado. Em Ashford, algumas decisões alteram o que acontece em seguida.',
  },
  {
    no: '03',
    title: 'Mundo aberto',
    text: 'Estradas de terra e asfalto ligam cidades, fazendas, postos e bosques num mapa contínuo. A caminhonete está estacionada no começo. O dia vira noite, o clima muda, e dá para dormir até o amanhecer.',
  },
  {
    no: '04',
    title: 'Ação',
    text: 'O jogo começa desarmado. Há uma pistola .45, e uma escopeta calibre 12 e um rifle .30-06 podem ser encontrados no mundo. Munição, lanterna e o ataque corpo a corpo entram quando a investigação deixa de ser só conversa.',
  },
]

export default function App() {
  return (
    <>
      <a className="skip" href="#conteudo">
        Ir para o conteúdo
      </a>
      <Nav />
      <main id="conteudo">
        <section className="hero" id="topo" aria-label="Abertura">
          <div className="hero-media">
            <Photo shot={shots.drive} eager />
            <div className="hero-shade" />
          </div>
          <div className="hero-copy">
            <p className="eyebrow">Blackwood County</p>
            <h1>The Last County</h1>
            <p className="tagline">A verdade nunca fica enterrada para sempre.</p>
            <p className="deck">
              Um jogo de investigação policial em primeira pessoa, numa região rural em que cada caso
              revela algo maior.
            </p>
            <div className="btn-row">
              <a className="btn btn-gold" href={release.pageUrl} target="_blank" rel="noreferrer">
                Jogar agora / Baixar para Mac
              </a>
              <a className="btn btn-ghost" href="#capitulos">
                Explorar o universo
              </a>
            </div>
            <p className="hero-note">Em desenvolvimento · versão inicial para macOS · Apple Silicon</p>
          </div>
        </section>

        <section className="section" id="sobre" aria-labelledby="sobre-titulo">
          <div className="wrap about-grid">
            <div className="reveal">
              <p className="eyebrow">O jogo</p>
              <h2 id="sobre-titulo">Uma região. Muitos segredos.</h2>
              <hr className="rule" />
              <div className="prose">
                <p>
                  THE LAST COUNTY é uma aventura policial em primeira pessoa, ambientada em Blackwood
                  County, um condado rural americano.
                </p>
                <p>
                  Você é Harper, investigador chamado pela xerife Ruth Calloway. Há gente desaparecida,
                  testemunhas que não contam a mesma história e papéis que contradizem o que se ouve na
                  rua. O trabalho é conversar, reunir evidências e seguir o que ainda não fecha.
                </p>
                <p>
                  A investigação é o centro. Em volta dela existem estradas, uma caminhonete, o ciclo do
                  dia e da noite, e situações em que a conversa acaba.
                </p>
              </div>
            </div>
            <figure className="frame about-photo reveal reveal-d2">
              <Photo shot={shots.whitaker} />
              <figcaption>{shots.whitaker.caption}</figcaption>
            </figure>
          </div>
        </section>

        <section className="section" id="historia" aria-labelledby="historia-titulo">
          <div className="wrap story-copy reveal">
            <p className="eyebrow">A história</p>
            <h2 id="historia-titulo">Nem toda história termina com uma resposta.</h2>
            <p className="lead">
              Os dois primeiros capítulos acontecem em Blackwood. O terceiro atravessa o rio e chega a
              Ashford.
            </p>
            <div className="prose">
              <p>
                Blackwood County é uma região de estradas, fazendas, um bar, uma capela e um bosque cheio
                de versões. Harper chega porque pessoas sumiram na Rota 9. A cidade tem uma lenda e um
                nome antigo para culpar. A xerife prefere procurar gente.
              </p>
              <p>
                Os casos seguintes puxam dívidas, depoimentos e contradições. O que parece um
                desaparecimento isolado começa a ligar moradores que, à primeira vista, não tinham nada
                a ver uns com os outros.
              </p>
              <p>
                No terceiro capítulo a Rota 9 continua para leste, pelo Passo do Corvo e pela ponte do
                rio Ash. Ashford é a cidade vizinha: maior, com delegacia própria e gente que não conhece
                Harper. Entre os novos nomes está Malcolm Voss, transportador conhecido e respeitado na
                cidade. A investigação chega até ele. O que isso significa, o jogo conta.
              </p>
            </div>
          </div>
          <figure className="bridge-band">
            <Photo shot={shots.bridge} />
            <figcaption>{shots.bridge.caption}</figcaption>
          </figure>
        </section>

        <section className="chapters" id="capitulos" aria-labelledby="capitulos-titulo">
          <div className="wrap section chapters-intro">
            <p className="eyebrow">Uma história em expansão</p>
            <h2 id="capitulos-titulo">Três capítulos. Um universo em expansão.</h2>
            <hr className="rule" />
            <p className="prose">
              Os três capítulos já estão na versão para macOS. O jogo continua em desenvolvimento.
            </p>
          </div>

          <article className="chapter">
            <div className="chapter-media">
              <Photo shot={shots.morning} />
            </div>
            <div className="chapter-copy">
              <p className="chapter-no" aria-hidden="true">
                I
              </p>
              <p className="eyebrow">Capítulo I</p>
              <h3>Blackwood</h3>
              <p className="stamp">Na versão para macOS</p>
              <p>
                Harper chega a pedido da xerife Ruth Calloway. Um caminhoneiro, uma família e o ajudante
                da xerife sumiram. Parte da cidade fala de uma lenda do bosque; outra, de um viúvo que
                mora afastado. A investigação começa na delegacia e segue pela Rota 9: posto, capela,
                fazendas, bosque. Os primeiros mistérios do condado estão aqui, contados em documentos,
                bilhetes e conversas que ficam no diário.
              </p>
              <p className="chapter-place">Blackwood County</p>
            </div>
          </article>

          <article className="chapter is-flip">
            <div className="chapter-media">
              <Photo shot={shots.sheriffLive} />
            </div>
            <div className="chapter-copy">
              <p className="chapter-no" aria-hidden="true">
                II
              </p>
              <p className="eyebrow">Capítulo II</p>
              <h3>As Contas de Vernon Blake</h3>
              <p className="stamp">Na versão para macOS</p>
              <p>
                Vernon Blake compra as dívidas do condado. Quem não paga perde mais do que dinheiro.
                Harper volta a interrogar, comparar depoimento com prova e decidir o que fazer com o que
                encontra. As contradições importam mais do que o gatilho, e a forma de conduzir cada caso
                pesa na reputação com a cidade.
              </p>
              <p className="chapter-place">Ainda em Blackwood</p>
            </div>
          </article>

          <article className="chapter">
            <div className="chapter-media">
              <Photo shot={shots.kettleLive} />
            </div>
            <div className="chapter-copy">
              <p className="chapter-no" aria-hidden="true">
                III
              </p>
              <p className="eyebrow">Capítulo III</p>
              <h3>Território de Ninguém</h3>
              <p className="stamp">Na versão para macOS</p>
              <p>
                Do outro lado do rio Ash, ninguém conhece você. Ainda. Ashford tem rua principal,
                polícia, comércio, pensão e um movimento que Blackwood não tem. Há personagens novos e
                casos novos. A investigação coloca no caminho Malcolm Voss, dono da Voss Transportes,
                benfeitor conhecido da cidade.
              </p>
              <p className="chapter-place">Ashford</p>
            </div>
          </article>
        </section>

        <section className="beginning" aria-labelledby="comeco-titulo">
          <p className="eyebrow">O condado não acaba aqui</p>
          <h2 id="comeco-titulo">Isso é apenas o começo.</h2>
          <p>
            Blackwood foi apenas o começo. Novas cidades, novos personagens, novos casos e histórias que
            se conectam estão sendo desenvolvidos. THE LAST COUNTY é um universo em expansão, construído
            capítulo por capítulo.
          </p>
        </section>

        <section className="section" id="mecanicas" aria-labelledby="mecanicas-titulo">
          <div className="wrap">
            <p className="eyebrow">Como se joga</p>
            <h2 id="mecanicas-titulo">Mais do que apertar o gatilho.</h2>
            <hr className="rule" />
            <div className="film">
              <figure>
                <Photo shot={shots.journal} />
                <figcaption className="caption">{shots.journal.caption}</figcaption>
              </figure>
              <figure>
                <Photo shot={shots.ruth} />
                <figcaption className="caption">{shots.ruth.caption}</figcaption>
              </figure>
              <figure>
                <Photo shot={shots.wheel} />
                <figcaption className="caption">{shots.wheel.caption}</figcaption>
              </figure>
              <figure>
                <Photo shot={shots.pistolLive} />
                <figcaption className="caption">{shots.pistolLive.caption}</figcaption>
              </figure>
            </div>
            <div className="pillars">
              {pillars.map((pillar) => (
                <article className="pillar" key={pillar.no}>
                  <p className="index-no">{pillar.no}</p>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="mundo" aria-labelledby="mundo-titulo">
          <div className="wrap">
            <p className="eyebrow">O mapa</p>
            <h2 id="mundo-titulo">Entre Blackwood e Ashford.</h2>
            <hr className="rule" />
            <div className="places">
              <figure className="place">
                <Photo shot={shots.road} />
                <figcaption className="place-copy">
                  <p className="eyebrow">Condado</p>
                  <h3>Blackwood</h3>
                  <ul>
                    <li>Estradas e florestas</li>
                    <li>Fazendas</li>
                    <li>Delegacia</li>
                    <li>Bar Cervo Negro</li>
                    <li>Capela e cemitério</li>
                    <li>Posto na Rota 9</li>
                  </ul>
                </figcaption>
              </figure>
              <figure className="place">
                <Photo shot={shots.tan} />
                <figcaption className="place-copy">
                  <p className="eyebrow">Cidade vizinha</p>
                  <h3>Ashford</h3>
                  <ul>
                    <li>Polícia de Ashford</li>
                    <li>Copper Kettle</li>
                    <li>Comércio da rua</li>
                    <li>Casos novos</li>
                    <li>Gente nova</li>
                  </ul>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <Gallery />

        <section className="section download" id="baixar" aria-labelledby="baixar-titulo">
          <div className="wrap download-grid">
            <div>
              <p className="eyebrow">Download</p>
              <h2 id="baixar-titulo">Sua investigação começa agora.</h2>
              <hr className="rule" />
              <div className="prose">
                <p>
                  THE LAST COUNTY está em desenvolvimento e já possui uma versão inicial disponível para
                  macOS.
                </p>
                <p>Baixe, explore Blackwood e descubra os primeiros casos.</p>
              </div>
              <div className="btn-row">
                <a className="btn btn-gold" href={release.pageUrl} target="_blank" rel="noreferrer">
                  Baixar para macOS
                </a>
                <a className="btn btn-ghost" href={release.zipUrl} target="_blank" rel="noreferrer">
                  Arquivo .zip da release
                </a>
              </div>
              <div className="notice">
                <p>
                  A versão no GitHub é uma pré-release. O botão principal abre a página de releases; o
                  segundo baixa <span translate="no">{release.file}</span> direto.
                </p>
                <ul>
                  <li>Extraia o app e mova para Aplicativos.</li>
                  <li>
                    Na primeira abertura o macOS pode bloquear o arquivo. Use o botão direito e Abrir, ou
                    siga as instruções da release.
                  </li>
                  <li>Por ser uma versão independente em desenvolvimento, podem existir bugs.</li>
                  <li>Não há build para Windows nem para outras plataformas.</li>
                </ul>
              </div>
            </div>
            <aside className="file" aria-label="Ficha da versão">
              <header>Ficha da versão</header>
              <dl>
                <div>
                  <dt>Plataforma</dt>
                  <dd>{release.platform}</dd>
                </div>
                <div>
                  <dt>Arquitetura</dt>
                  <dd>{release.arch}</dd>
                </div>
                <div>
                  <dt>Versão</dt>
                  <dd>
                    {release.tag} · {release.commit}
                  </dd>
                </div>
                <div>
                  <dt>Publicação</dt>
                  <dd>{release.published}</dd>
                </div>
                <div>
                  <dt>Arquivo</dt>
                  <dd>{release.file}</dd>
                </div>
                <div>
                  <dt>Estado</dt>
                  <dd>{release.status}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-inner">
            <div>
              <strong>THE LAST COUNTY</strong>
              <p>Uma produção independente.</p>
            </div>
            <nav aria-label="Rodapé">
              <a href={release.repoUrl} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={release.pageUrl} target="_blank" rel="noreferrer">
                Baixar jogo
              </a>
              <a href="#topo">Voltar ao início</a>
            </nav>
          </div>
          <p className="legal">© {year} THE LAST COUNTY</p>
        </div>
      </footer>
    </>
  )
}
