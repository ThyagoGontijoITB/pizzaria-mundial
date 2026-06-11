import MenuFuncionario from '../MenuFuncionario/MenuFuncionario'


const ListarProduto = () => {


const arrayProdutos = [


    {
        id: 1,
        nome: "Pizza de calabresa ",
        PrecoVenda: 54.90,
        descricao:"Pizza de calabresa  com cebola e azeitona sem caroço"
    },


    {
         id: 2,
        nome: "Pizza de muçarela ",
        PrecoVenda: 64.90,
        descricao:"Pizza de muçarela com bastante queijo e tomate"

    },

         {

         id: 3,
        nome: "Pizza de Frango ",
        PrecoVenda: 44.90,
        descricao:"Pizza de Frango com catupiry"
    },

]


        return (
            <div className='container'>
        <MenuFuncionario/>  
            <p>Lista de produtos</p>
            </div>
        )


}
 export default ListarProduto


 