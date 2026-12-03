import "./Projeto.css";

const categorias = [
    {
        titulo: "Diagramas e Modelagem",
        descricao: "Representação da estrutura, arquitetura e modelagem do sistema.",
        pasta: "diagramas",
        imagens: [
            {
                nome: "Arquitetura do Sistema",
                arquivo: "arquitetura-sistema.png",
            },
            {
                nome: "Diagrama de Classe",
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
            { nome: "Protótipo de Login", arquivo: "prototipo-login.png" },
            { nome: "Protótipo do Dashboard", arquivo: "prototipo-dashboard.png" },
            { nome: "Protótipo do Dashboard", arquivo: "prototipo-consulta-pessoas.png" },
            { nome: "Protótipo do Dashboard", arquivo: "prototipo-menu-acoes.png" },
            { nome: "Protótipo do Dashboard", arquivo: "prototipo-visualizacao-pessoa.png" },
            { nome: "Protótipo do Dashboard", arquivo: "prototipo-visualizar-fotos.png" },
            { nome: "Protótipo do Dashboard", arquivo: "prototipo-visualizar-desaparecimento.png" },
            { nome: "Protótipo do Dashboard", arquivo: "prototipo-editar-pessoa.png" },
            { nome: "Protótipo do Dashboard", arquivo: "prototipo-excluir-pessoa.png" },
            { nome: "Protótipo do Dashboard", arquivo: "prototipo-localizar-pessoa.png" },
            { nome: "Protótipo do Dashboard", arquivo: "prototipo-localizacao-mapa.png" },
            { nome: "Protótipo do Dashboard", arquivo: "prototipo-localizacao-historico.png" },

            { nome: "Protótipo do Dashboard", arquivo: "prototipo-consulta-agentes.png" },
            { nome: "Protótipo do Dashboard", arquivo: "prototipo-menu-acoes-agentes.png" },
            { nome: "Protótipo do Dashboard", arquivo: "prototipo-visualizacao-agente.png" },
            { nome: "Protótipo do Dashboard", arquivo: "prototipo-editar-agente.png" },
            { nome: "Protótipo do Dashboard", arquivo: "prototipo-excluir-agente.png" },

            { nome: "Protótipo do Dashboard", arquivo: "prototipo-reconhecimento-facial.png" },
            { nome: "Protótipo do Dashboard", arquivo: "prototipo-imagem-reconhecimento.png" },
            { nome: "Protótipo do Dashboard", arquivo: "prototipo-sem-correspondencia-reconhecimento.png" },
            { nome: "Protótipo do Dashboard", arquivo: "prototipo-com-correspondencia-reconhecimento.png" },

            { nome: "Protótipo do Dashboard", arquivo: "prototipo-coverage.png" },
        ],
    },
];

function Projeto() {
    return (
        <main className="pagina-projeto">
            <header className="projeto-header">
                <h1>Conheça o Projeto</h1>

                <p>
                    Rede Colaborativa de Cruzamento Biométrico para
                    Identificação e Localização de Pessoas Desaparecidas
                </p>
            </header>

            {categorias.map((categoria) => (
                <section className="projeto-secao" key={categoria.pasta}>
                    <h2>{categoria.titulo}</h2>
                    <p>{categoria.descricao}</p>

                    <div className="projeto-galeria">
                        {categoria.imagens.map((imagem) => (
                            <article className="projeto-card" key={imagem.arquivo}>
                                <img
                                    src={`/${categoria.pasta === "diagramas"
                                        ? "diagramas"
                                        : `diagramas/${categoria.pasta}`
                                        }/${imagem.arquivo}`}
                                    alt={imagem.nome}
                                    loading="lazy"
                                />

                                <h3>{imagem.nome}</h3>
                            </article>
                        ))}
                    </div>
                </section>
            ))}
        </main>
    );
}

export default Projeto;