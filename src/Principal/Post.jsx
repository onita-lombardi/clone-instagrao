import { useState } from "react";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { LuMessageCircle } from "react-icons/lu";
import { BiRepost } from "react-icons/bi";
import { LuBookmark } from "react-icons/lu";
import { LuSendHorizontal } from "react-icons/lu";
import { MdVerified } from "react-icons/md";
import { LuDot } from "react-icons/lu";
import { HiOutlineDotsHorizontal } from "react-icons/hi";

export default function Post(props) {
    const [likes, setLikes] = useState(props.likes);
    const [favoritado, setFavoritado] = useState(false);


    const handleLike = () => {
        if (favoritado == false) {
            setLikes(likes + 1);
            setFavoritado(true);
        } else {
            setLikes(likes - 1);
            setFavoritado(false);
        }
    };

    return (

        <div className="Post">
            <div className="post_header">
                <div className="dadosPerfilPost">
                    <div className="imgPerfilPost cursor">
                        <img src={props.profileImage} alt="Profile" loading="lazy"/>
                    </div>
                    <span className="cursor">{props.username}</span>
                    <span className="iconeVerificado cursor">{props.verificado ? <MdVerified className="centralizado" /> : ""}</span>
                    <span><LuDot className="centralizado" /></span>
                    <span className="time">{props.time}</span>
                </div>
                <div className="menuPost">
                    <span className="seguir cursor">{props.seguindo ? "" : "Seguir"}</span>
                    <button><HiOutlineDotsHorizontal /></button>
                    <span></span>
                </div>
            </div>

            <img src={props.postImage} alt="Post" className="post_image" loading="lazy"/>

            <div className="post_footer">
                <div className="botoesJuntos">
                    <div className="botaoQuantidade">
                        <button onClick={handleLike}> {favoritado ? <FaHeart className="corCoracao"/> : <FaRegHeart />}</button>
                        <span>{likes}</span>
                    </div>
                    <div className="botaoQuantidade">
                        <button><LuMessageCircle className="virarIconeComentario" /></button>
                        <span>{props.quantComentarios}</span>
                    </div>
                    <div className="botaoQuantidade">
                        <button><BiRepost className="virarIconeRepost" /></button>
                        <span>{props.quantRepost}</span>
                    </div>
                    <button><LuSendHorizontal className="IconeMessage" /></button>
                </div>
                <div className="botaoSalvar">
                    <button><LuBookmark /></button>
                </div>
            </div>

            <div className="post_caption">
                <div>
                    <span className="usernamePost cursor">{props.username}</span>
                    <span className="iconeVerificado cursor">{props.verificado ? <MdVerified className="centralizado" /> : ""}</span>
                </div>
                <span>{props.caption}</span>
            </div>
        </div>

    );
}