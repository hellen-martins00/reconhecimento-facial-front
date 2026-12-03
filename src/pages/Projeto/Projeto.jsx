import Projeto from "./pages/Projeto/Projeto";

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
                nome: "Arquitetura do Sistema",
                arquivo: "arquitetura-sistema.png",
            },
            {
                nome: "Modelo Entidade-Relacionamento",
                arquivo: "modelo-entidade-relacionamento.png",
            },
        ],
    },
    {
        titulo: "Protótipos",
        descricao: "Representações das interfaces planejadas para o sistema.",
        pasta: "prototipos",
        imagens: [
            { nome: "Protótipo de Login", arquivo: "prototipo-login.png" },
            { nome: "Protótipo do Dashboard", arquivo: "prototipo-dashboard.png" },
        ],
    },
    {
        titulo: "Interfaces Implementadas",
        descricao: "Telas efetivamente desenvolvidas na aplicação.",
        pasta: "interfaces",
        imagens: [
            { nome: "Tela de Login", arquivo: "tela-login.png" },
            { nome: "Dashboard", arquivo: "tela-dashboard.png" },
        ],
    },
    {
        titulo: "Desenvolvimento",
        descricao: "Registros visuais das funcionalidades implementadas.",
        pasta: "desenvolvimento",
        imagens: [
            {
                nome: "Reconhecimento Facial",
                arquivo: "reconhecimento-facial.png",
            },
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
                                    src={`/imagens-projeto/${categoria.pasta}/${imagem.arquivo}`}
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