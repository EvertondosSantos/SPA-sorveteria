// import "./globals.css";
import style from "./page.module.css";
import Image from "next/image";
import ImgProdutos from "../../public/banner-sabores.jpg";
import ImgEventos from "../../public/eventos-image.jpg";
import ImgSobre from "../../public/sobre-image.jpg";




export default function Home() {
return (
    <main className={style.main}>
        <section className={style.banner}>
            <h1>SORVETE ARTESANAL</h1>
        </section>
        <section className={style.bloco_home}>
            <Image alt="Sete bolas de sorvete juntas representando sete sabores diferentes" src={ImgProdutos}/>
            <div>
                <h2>Nossos produtos</h2>
                <span>Novos e deliciosos!</span>
                <p>Sorvete bom é aquele feito com os melhores ingredientes! Aqui na gelateria todos os nossos produtos são naturais, à base de frutas e sem nenhum conservante! Também temos opções sem lactose e sem açúcar. Venha conhecer e perceber que tem como o sorvete ser delicioso e saudável ao mesmo tempo!</p>
            </div>
        </section>
        <section className={style.bloco_home}>
            <Image alt="Mesa enfeitada com tipos variádos de complementos para sorvete" src={ImgEventos}/>
            <div>
                <h2>NOSSOS EVENTOS</h2>
                <span>Delicias com sorvete!</span>
                <p>Mais do que uma sorveteria, uma extensão da sua casa! Estamos aqui prontinhos para te atender e oferecer os melhores eventos com os melhores sorvete da sua vida! Venha nos conhecer e passar um tempo aqui com a gente.</p>
            </div>
        </section>
        <section className={style.bloco_home}>
            <Image alt="Quatro amigos juntando os sorvetes como uma forma de brinde" src={ImgSobre}/>
            <div>
                <h2>SOBRE NÓS</h2>
                <span>Alegria em cada casquinha!</span>
                <p>Venha tomar o melhor sorvete da região aqui com a gente! Nós estamos há anos no mercado produzindo o que tem de melhor para o 	nosso cliente e você não pode ficar fora dessa. Venha nos fazer uma visita e aproveite o melhor atendimento e o melhor sorvete da cidade.</p>
            </div>
        </section>
    </main>
);
}
