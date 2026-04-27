export default function PerfilSugestao(props) {
    return (
        <div className="sugestaoPerfil">
            <div className="dadosEImgPerfilSugestao">

                <div className="profileImageSugestao">
                    <img src={props.profileImage} alt="Profile" loading="lazy"/>
                </div>

                <div className="dadosPerfilSugestao">
                    <span className="cursor">{props.nomePerfil}</span>
                    <div className="perfilAmigosComum">
                        <div className="profileImageAmigoComum">
                            <img src={props.profileImageAmigoComum} alt="Profile" loading="lazy"/>
                        </div>
                        <span className="corCinza">Seguido(a) por {props.nomePerfilAmigoComum}</span>
                    </div>
                </div>
                
            </div>
            <span className="cursor seguirSugestao">Seguir</span>
        </div>
    );
}