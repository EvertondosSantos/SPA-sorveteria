import style from './sabores.module.css';
import Image from 'next/image';
import imgOreo from "../../../public/sabor-oreo.png";
import imgPistache from "../../../public/sabor-pistache.png";
import imgCookieAvela from "../../../public/sabor-cookies-avela.png";
import imgKiwi from "../../../public/sorbet-kiwi.png";
import imgMorango from "../../../public/sorbet-morango.png";
import imgLimao from "../../../public/sorbet-limao.png";

export default function Sabores() {
    return (
        <main>
            <section className={style.banner}>
                <h1>Nossos Sabores</h1>
            </section>
            <section className={style.main}>
                <h2 className={style.titulo_galeria}>SABORES DE SORVETE</h2>
                <div className={style.galeria}>
                    <div>
                        <Image src={imgOreo} alt="Banner de sabores" />
                        <h3>Sorvete de Oreo</h3>
                        <p>Delicioso sorvete sabor Oreo. Uma explosão de sabor.</p>
                    </div>
                    <div>
                        <Image src={imgPistache} alt="Sorvete Pistache" />
                        <h3>Sorvete Pistache</h3>
                        <p>Cremoso sorvete sabor pistache com pedacinhos de semente.</p>
                    </div>
                    <div>
                        <Image src={imgCookieAvela} alt="Banner de sabores" />
                        <h3>Sorvete Cookies & Avelã</h3>
                        <p>O nosso melhor sorvete. Você vai adorar o sabor.</p>
                    </div>
                    <div>
                        <Image src={imgKiwi} alt="Banner de sabores" />
                        <h3>Sorvete de Kiwi</h3>
                        <p>Delicioso e refrescante sorvete sabor kiwi. Rico em vitamina C.</p>
                    </div>
                    <div>
                        <Image src={imgMorango} alt="Banner de sabores" />
                        <h3>Sorvete de Morango</h3>
                        <p>Sorvete de morango gourmet. Tradicional e saboroso.</p>
                    </div>
                    <div>
                        <Image src={imgLimao} alt="Banner de sabores" />
                        <h3>Sorvete de Limão Siciliano</h3>
                        <p>O incrivel sorvete gourmet de limão siciliano vai te encantar.</p>
                    </div>
                </div>
            </section>
        </main>
    );
}