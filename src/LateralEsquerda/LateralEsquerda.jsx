import ListItem from "./ListItem"
import "./LateralEsquerda.css"
import { GoHomeFill } from "react-icons/go";
import { LuSquarePlay } from "react-icons/lu";
import { LuSendHorizontal } from "react-icons/lu";
import { IoSearchSharp } from "react-icons/io5";
import { FaRegCompass } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import { IoAdd } from "react-icons/io5";
import { IoMenuSharp } from "react-icons/io5";
import { IoLogoInstagram } from "react-icons/io5";
import { IoGridOutline } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";

export default function LateralEsquerda() {
    return (
        <div className='LateralEsquerda'>
                <div className="logoInstagram"><IoLogoInstagram /></div>
                <ul>
                    <ListItem icone={<GoHomeFill />} texto="Página inicial" />
                    <ListItem icone={<LuSquarePlay />} texto="Reals" />
                    <ListItem icone={<LuSendHorizontal className="IconeMessage" />} texto="Mensagens" />
                    <ListItem icone={<IoSearchSharp />} texto="Pesquisa" />
                    <ListItem icone={<FaRegCompass />} texto="Explorar" />
                    <ListItem icone={<FaRegHeart />} texto="Notificações" />
                    <ListItem icone={<IoAdd />} texto="Criar" />
                    <ListItem icone={<CgProfile/>} texto="Perfil" />
                </ul>

                <ul>
                    <ListItem icone={<IoMenuSharp />} texto="Mais" />
                    <ListItem icone={<IoGridOutline />} texto="Também do Instagrão" />
                </ul>
        </div>
    )
}