
import "./Projeto.css";

const categorias = [
    {
        titulo: "Diagramas e Modelagem",
        descricao:
            "Representação da arquitetura, estrutura e modelagem do sistema.",
        pasta: "diagramas",
        imagens: [
            {
                nome: "Arquitetura do Sistema",
                arquivo: "arquitetura-sistema.png",
            },
            {
                nome: "Diagrama de Classes",
                arquivo: "diagrama-classe.png",
            },
            {
                nome: "Diagrama de Casos de Uso",
                arquivo: "diagrama-casos-uso.png",
            },
            {
                nome: "Modelo Entidade-Relacionamento",
                arquivo: "modelo-entidade-relacionamento.png",
            },
        ],
    },
    {
        titulo: "Interfaces Implementadas",
        descricao: "Telas efetivamente desenvolvidas na aplicação.",
        pasta: "prototipos",
        imagens: [
            { nome: "Login", arquivo: "prototipo-login.png" },
            { nome: "Dashboard", arquivo: "prototipo-dashboard.png" },
            { nome: "Consulta de pessoas", arquivo: "prototipo-consulta-pessoas.png" },
            { nome: "Menu de ações", arquivo: "prototipo-menu-acoes.png" },
            { nome: "Visualizar pessoa", arquivo: "prototipo-visualizacao-pessoa.png" },
            { nome: "Visualizar fotos", arquivo: "prototipo-visualizar-fotos.png" },
            { nome: "Visualizar registro de desaparecimento", arquivo: "prototipo-visualizar-desaparecimento.png" },
            { nome: "Editar pessoa", arquivo: "prototipo-editar-pessoa.png" },
            { nome: "Excluir pessoa", arquivo: "prototipo-excluir-pessoa.png" },
            { nome: "Localizar pessoa", arquivo: "prototipo-localizar-pessoa.png" },
            { nome: "Localização", arquivo: "prototipo-localizacao-mapa.png" },
            { nome: "Histórico de localização", arquivo: "prototipo-localizacao-historico.png" },
            { nome: "Consulta de agentes", arquivo: "prototipo-consulta-agentes.png" },
            { nome: "Menu de ações de agentes", arquivo: "prototipo-menu-acoes-agentes.png" },
            { nome: "Visualização de agente", arquivo: "prototipo-visualizacao-agente.png" },
            { nome: "Editar agente", arquivo: "prototipo-editar-agente.png" },
            { nome: "Excluir agente", arquivo: "prototipo-excluir-agente.png" },
            { nome: "Reconhecimento facial", arquivo: "prototipo-reconhecimento-facial.png" },
            { nome: "Envio da imagem", arquivo: "prototipo-imagem-reconhecimento.png" },
            { nome: "Sem correspondência", arquivo: "prototipo-sem-correspondencia-reconhecimento.png" },
            { nome: "Possível correspondência", arquivo: "prototipo-com-correspondencia-reconhecimento.png" },
            { nome: "Bateria de testes", arquivo: "prototipo-coverage.png" },
        ],
    },
];

function Projeto() {
    return (
        <main className="pagina-projeto">

            <header className="projeto-header">
                <span className="projeto-overline">
                    REDE BIOMÉTRICA
                </span>

                <h1>Conheça o Projeto</h1>

                <p>
                    Rede Colaborativa de Cruzamento Biométrico para
                    Identificação e Localização de Pessoas Desaparecidas.
                </p>
            </header>

            <div className="projeto-conteudo">

                {categorias.map((categoria) => (
                    <section
                        className="projeto-secao"
                        key={categoria.pasta}
                    >
                        <div className="projeto-secao-header">

                            <div>
                                <h2>{categoria.titulo}</h2>
                                <p>{categoria.descricao}</p>
                            </div>

                            <span className="projeto-contador">
                                {categoria.imagens.length} imagens
                            </span>

                        </div>

                        <div className="projeto-galeria">

                            {categoria.imagens.map((imagem) => {
                                const caminho =
                                    categoria.pasta === "diagramas"
                                        ? `/diagramas/${imagem.arquivo}`
                                        : `/diagramas/prototipos/${imagem.arquivo}`;

                                return (
                                    <article
                                        className="projeto-card"
                                        key={imagem.arquivo}
                                    >
                                        <div className="projeto-imagem">
                                            <img
                                                src={caminho}
                                                alt={imagem.nome}
                                                loading="lazy"
                                                decoding="async"
                                            />
                                        </div>

                                        <div className="projeto-card-info">
                                            <h3>{imagem.nome}</h3>
                                        </div>
                                    </article>
                                );
                            })}

                        </div>
                    </section>
                ))}

            </div>
        </main>
    );
}

export default Projeto;
