export default function Home() {
  return (
    <>
      <div className="items-center flex flex-col w-screen h-full">
        <header className="flex w-full h-[90px] justify-around items-center ">
            <div className="w-[120px] h-[50px] flex justify-center items-center text-xl font-semibold text-cinzamaisescuro">
                <p>IakwenĨ</p>
            </div>
            <div className="flex h-[50px] w-[350px] justify-around items-center text-cinzaescuro bg-cinzaclaro rounded-[100px] text-xl font-semibold">
                <p>
                    Dícionario 
                </p>
                <p>
                    Ajuda
                </p>
                <p>
                    Sobre nós
                </p>
            </div>
            <div className="text-cinzamaisescuro flex h-[50px] w-[120px] justify-center items-center rounded-[15px] border border-cinzamaisescuro border-solid text-xl font-semibold">
                <p>Entrar</p>
            </div>
        </header>
        <div className="w-[90vw] h-[200px] flex justify-center items-center text-9xl font-black text-cinzamaisescuro">
            <p>
                OFAYÉ
            </p>
        </div>
        <div className="w-[90vw] bg-cinzaclaro h-[600px] rounded-[30px] "></div>
        <div className=" w-[90vw] h-[50px] flex justify-between items-center" style={{paddingTop:'20px'}}>
            <div className="flex gap-[10px]">
                <div className="bola"></div>
                <div className="bola"></div>
                <div className="w-[40px] h-[25px] bg-cinzamaisescuro rounded-[20px]"></div>
            </div>
            <div className="flex gap-[20px]">
                <div className="circulo text-cinzamaisescuro"><i className='bxr  bx-chevron-left'></i> </div>
                <div className="circulo text-cinzamaisescuro"><i className='bxr  bx-chevron-right'></i> </div>
            </div>
        </div>
        <div className="flex flex-col w-full items-center justify-around h-[200px]">
            <div className="flex w-[80vw] text-5xl font-extrabold text-cinzamaisescuro">
                <p>Título</p>
            </div>
            <div className="flex text-xl w-[90vw] font-roboto text-cinzaescuro text-center">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda perferendis dolorum repellat fugiat facere pariatur? Alias laudantium pariatur eveniet? Non provident accusamus temporibus iusto suscipit nam cum cumque et laboriosam?</p>
            </div>
        </div>
        <div className="h-[100px] w-full flex justify-center items-center">
            <div className="w-[90vw] h-[2px] bg-cinzaescuro"></div>
        </div>
        <div className="baixo2">
            <div className="esp"></div>
            <div className="esp2"></div>
            <div className="cim text-5xl font-extrabold text-cinzamaisescuro">Titulo</div>
            <div className="mei">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil eius optio modi quibusdam eaque molestias sapiente neque officia pariatur! Sapiente doloremque qui omnis quidem illo fugiat nihil consequatur iusto velit.</div>
            <div className="baix"></div>
            <div className="img2"></div>
        </div>
        <div className="topicos">
            <div className="pt1">
                <div className="top tit2">Dicionário</div>
                  <div className="txt1 par2">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quisquam fugit quaerat dicta accusantium necessitatibus, perferendis saepe ipsam nostrum distinctio modi provident cupiditate ad illum eligendi vel repellendus earum soluta minus.</div>
            </div>
            <div className="pt2">
                <div className="top tit2">Jogo da Língua</div>
                <div className="txt2 par2">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quisquam fugit quaerat dicta accusantium necessitatibus, perferendis saepe ipsam nostrum distinctio modi provident cupiditate ad illum eligendi vel repellendus earum soluta minus.</div>
            </div>
            <div className="pt3">
                <div className="top tit2">Tópico</div>
                <div className="txt3 par2">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quisquam fugit quaerat dicta accusantium necessitatibus, perferendis saepe ipsam nostrum distinctio modi provident cupiditate ad illum eligendi vel repellendus earum soluta minus.</div>
            </div>
        </div>
        <footer className="w-full h-[200px] bg-cinzaclaro">
            
        </footer>
    </div>
    </>
  );
}
