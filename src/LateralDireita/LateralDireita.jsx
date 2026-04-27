import gabau from "../assets/gabau.webp"
import gabau2 from "../assets/gabau2.webp"
import torrePerfil from "../assets/perfil-torre.jpg"
import sofia from "../assets/sofia.jpg"
import sofiaJuriki from "../assets/Sofia_Juriki.webp"
import borboleta from "../assets/borboleta.jpg"
import gato1 from "../assets/gato1.jpg"
import PerfilSugestao from "./PerfilSugestao"
import CampoMensagem from "./CampoMensagem"
import { LuDot } from "react-icons/lu";
import { FaFaceGrinBeam } from "react-icons/fa6";
import "./LateralDireita.css"

export default function LateralDireita() {
    return (
        <div className="LateralDireita">

            <div className="usuarioPerfil">
                <div className="perfilEImg">
                    <div className="imgPerfil">
                        <img src={borboleta} alt="Profile" loading="lazy"/>
                    </div>
                    <div className="usuarioDados">
                        <span className="nomeDeUsuario">asas.da.luz</span>
                        <span className="nomePerfil corCinza">Luz Butterfly</span>
                    </div>
                </div>
                <span className="mudar">Mudar</span>
            </div>

            <div className="titulosecaosugestao">
                <span>Sugestões para você</span>
                <span className="verTudo cursor">Ver tudo</span>
            </div>

            <div className="sugestoes">
                <PerfilSugestao
                    profileImage={gabau2}
                    nomePerfil="Gabau Lindo"
                    profileImageAmigoComum={gabau}
                    nomePerfilAmigoComum="gabau"
                />
                <PerfilSugestao
                    profileImage={sofiaJuriki}
                    nomePerfil="Sofia Juriki"
                    profileImageAmigoComum={sofia}
                    nomePerfilAmigoComum="sofiaj"
                />
                <PerfilSugestao
                    profileImage={torrePerfil}
                    nomePerfil="diariodeviagem"
                    profileImageAmigoComum={gato1}
                    nomePerfilAmigoComum="bigodes"
                />
            </div>

            <div className="capitionLateralDireita">
                <p><span className="captionHover">Sobre</span> <LuDot /> <span className="captionHover">Ajuda</span>
                    <LuDot /> <span className="captionHover">Imprensa</span> <LuDot /> <span className="captionHover">API</span>
                    <LuDot /> <span className="captionHover">Privacidade</span> <LuDot /> <span className="captionHover">Termos</span></p>
                <p className="aumentar"><span className="captionHover">Localizações</span> <LuDot /> <span className="captionHover">Idioma</span> <LuDot /> 
                    <span className="captionHover">Contato</span> </p>
                <span className="direitos">© 2026 INSTAGRÃO <FaFaceGrinBeam /></span>
            </div>

            <CampoMensagem />
        </div>
    );
}