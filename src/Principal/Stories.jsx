import { useState } from "react";
import Storie from "./Storie"
import gabau from "../assets/gabau.webp"
import sofia from "../assets/sofia.jpg"
import gato1 from "../assets/gato1.jpg"
import gato2 from "../assets/gato2.jpg"
import gato3 from "../assets/gato3.jpg"
import cachorro1 from "../assets/cachorro1.jpg"
import cachorro2 from "../assets/cachorro2.jpg"
import cachorro3 from "../assets/cachorro3.jpg"
import cavalo from "../assets/cavalo.jpg"
import pato from "../assets/pato.jpg"
import jabuti from "../assets/jabuti.jpg"
import borboleta from "../assets/borboleta.jpg"
import galinha from "../assets/galinha.jpg"

import { IoIosArrowDroprightCircle } from "react-icons/io";
import { IoIosArrowDropleftCircle } from "react-icons/io";

export default function Stories() {

    const [visivelParte1, setvisivelParte1] = useState(true);

    const passarStorie = () => {
        if (visivelParte1 == true) {
            setvisivelParte1(false);
        } else {
            setvisivelParte1(true);
        }
    }


    return (

        <div className="carrosel">

        {
            visivelParte1 ? 
                < div className="Stories" >
                    <button onClick={passarStorie} className="inativa"><IoIosArrowDropleftCircle/></button>
                    <Storie profileImage={sofia}
                        username="sofiaj" />
                    <Storie profileImage={gato3}
                        username="miaulinda" />
                    <Storie profileImage={cavalo}
                        username="relampago" />
                    <Storie profileImage={pato}
                        username="quack" />
                    <Storie profileImage={cachorro1}
                        username="doguinho" />
                    <Storie profileImage={gato2}
                        username="gatinho" />
                    <button onClick={passarStorie} className="ativa"><IoIosArrowDroprightCircle/></button>
                </div > 
            :
                <div className="Stories">
                    <button onClick={passarStorie} className=""><IoIosArrowDropleftCircle/></button>
                    <Storie profileImage={gabau}
                        username="gabau" />
                    <Storie profileImage={gato1}
                        username="bigodes" />
                    <Storie profileImage={galinha}
                        username="sra.galinha" />
                    <Storie profileImage={cachorro2}
                        username="caramelo" />
                    <Storie profileImage={jabuti}
                        username="tartarugo" />
                    <Storie profileImage={cachorro3}
                        username="melzinha" />
                    <button className="inativa"><IoIosArrowDroprightCircle/></button>
                </div>
        }

        </div >

    );
}