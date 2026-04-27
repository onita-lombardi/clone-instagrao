import { LuSendHorizontal } from "react-icons/lu";

export default function CampoMensagem(props) {

    return (
        <div className="campoMensagem cursor">
            <LuSendHorizontal className="IconeMessage tamanhoIconeMessagem" />
            <span>Mensagens</span>
        </div>
    );

}