import './perfil.css'

const Perfil = () => {
    const usuario = {
        nome: "Felipe Lima",
        avatar: 'https://github.com/fdelima-dev.png'
    }

    return(
        <div>
            <img className="perfil-imagem" src={usuario.avatar} />
            <h3 className="perfil-titulo">{usuario.nome}</h3>        
        </div>
    )
}

export default Perfil