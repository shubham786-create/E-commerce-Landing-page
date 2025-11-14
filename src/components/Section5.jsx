const Section5 = () => {
    const userdata=[
  {
    image:'https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?q=80&w=763&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title:'Leather Bags',
    content:'Lorem ipsum dolor sit, amet consectetur adipisicing elit'
  },
   {
    image:'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title:'',
    content:''
  },
   {
    image:'https://images.unsplash.com/photo-1610152564587-03771716da38?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title:'',
    content:''
  },
   {
    image:'https://images.unsplash.com/photo-1578939662863-5cd416d45a69?q=80&w=1107&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title:'Different Types',
    content:'Lorem ipsum dolor sit, amet consectetur adipisicing elit'
  }
 ]
  return (
    <section className='  mt-10 flex w-full  gap-5 h-250 '>
            <div className='first w-[40%] h-full overflow-hidden bg-no-repeat bg-cover bg-center mix-blend-multiply ml-8' >
             
            <div className='w-full h-full flex flex-col justify-center items-center p-2 '>
              <h1 className='text-4xl text-black font-bold mb-5'>Explore Our Products</h1>
              <p className='text-black'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit nam, nobis numquam recusandae at ipsa ullam dolores temporibus atque ea, amet assumenda dolor corrupti accusamus delectus quas rem distinctio exercitationem voluptates quisquam laudantium, officiis totam magnam! Harum placeat qui commodi porro, iure vel consectetur? Commodi nihil eos quam debitis, <span className="font-bold">autem vel vitae molestiae eaque adipisci dolore sapiente cum, asperiores sint, quidem molestias corrupti totam et saepe harum fugit velit soluta? Voluptatibus cumque est laborum recusandae nemo, libero, cum unde, accusamus nihil laudantium id iure velit.</span> Culpa beatae tempora tempore cumque maiores tenetur repellendus deleniti, perspiciatis nemo autem! Magni, hic sit..<br />Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt cumque, labore aliquam nulla sint obcaecati ipsa at quo, neque fugit quisquam quibusdam corrupti. Blanditiis voluptatibus unde vel, laboriosam iusto nihil facilis culpa, dolorum deserunt sequi eius cumque modi quam aspernatur. Accusantium fugit recusandae veritatis nisi nihil molestias vero eligendi iusto.<br />Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, voluptates. Repudiandae reprehenderit sequi quaerat repellendus a ab dolor magnam dolorem.<br />Lorem ipsum dolor sit amet consectetur adipisicing elit. Error autem quis, cupiditate facilis libero iure nam nulla corporis ipsam repellat possimus nostrum. Et, eos quae dolores incidunt vel explicabo id ipsa corrupti deserunt voluptatem ratione non blanditiis, ab fugiat dicta laboriosam cumque, quasi debitis esse sit inventore. Neque repudiandae, voluptatum quis provident optio blanditiis, consequuntur in consequatur, odio et quisquam id reprehenderit quam ratione? Animi suscipit sint omnis. Explicabo numquam earum placeat tempore blanditiis nobis aliquam dolor, fuga alias iusto.</p>
              <button className='p-3 text-2xl text-white border-4 mt-4 cursor-pointer'>Purchase Now</button>
            </div>
            </div>
            <div className='second w-[50%]  grid grid-cols-2 grid-rows-2 gap-5'>
              {userdata.map((elem,index)=>{
                return(
                  <div className='bg-cover bg-center bg-no-repeat mix-blend-multiply'  key={ index} style={{ backgroundImage: `url(${elem.image})` }}>
               <div className=' bg-black/25 flex flex-col justify-center items-center w-full h-full'>
                <h1 className='text-2xl text-white font-bold'>{elem.title}</h1>
                <p className='text-white p-2 text-center'>{elem.content}</p>
                
               </div>
               </div>
                )
              })}
            </div>
          </section> 
  )
}

export default Section5