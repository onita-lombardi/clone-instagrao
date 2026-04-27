import Post from "./Post"
import circo from "../assets/circo.jpg"
import palhaco from "../assets/palhaco.jpg"
import torre from "../assets/torre.jpg"
import torrePerfil from "../assets/perfil-torre.jpg"
import acampar from "../assets/acampar.jpg"
import acamparPerfil from "../assets/perfil-acampar.jpg"
import noronha from "../assets/fernando-noronha.jpg"
import noronhaPerfil from "../assets/perfil-noronha.jpg"

import Storie from "./Storie"

import "./Principal.css"
import Stories from "./Stories"

export default function Principal() {

    return (
        <div className="Principal">

            <Stories />

            <Post profileImage={palhaco}
                username="sonhodecirco"
                verificado={true}
                time="1 sem"
                postImage={circo}
                likes={100}
                quantComentarios={30}
                quantRepost={10}
                seguindo={false}
                caption="Tem algo mágico em ver o impossível acontecer bem na sua frente…
                        um dia ainda vou assistir a um espetáculo assim." />


            <Post profileImage={torrePerfil}
                username="diariodeviagem"
                time="2 d"
                verificado={true}
                postImage={torre}
                likes={300}
                seguindo={false}
                quantComentarios={30}
                quantRepost={50}
                caption="Dizem que à noite ela fica ainda mais bonita… difícil não acreditar." />


            <Post profileImage={acamparPerfil}
                username="noitesdeestrelas"
                time="11 h"
                verificado={false}
                postImage={acampar}
                likes={70}
                seguindo={true}
                quantComentarios={5}
                quantRepost={0}
                caption="Ver a natureza assim, de perto… deve ser inesquecível." />

            <Post profileImage={noronhaPerfil}
                username="destinonatureza"
                time="1 h"
                verificado={true}
                postImage={noronha}
                likes={1000}
                seguindo={true}
                quantComentarios={300}
                quantRepost={90}
                caption="Tem lugares que parecem parar o tempo… só pra você sentir o momento." />
        </div>
    );
}