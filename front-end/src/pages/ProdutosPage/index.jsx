import { useEffect, useState } from 'react'
import api from '../../services/api'
import '../UsuariosPage/styles.css'

export default function ProdutosPage() {
  const [produtos, setProdutos] = useState([])

  useEffect(() => {
    async function fetchProdutos() {
      try {
        const response = await api.get('/produtos')
        setProdutos(response.data)
      } catch (error) {
        console.error('Erro ao buscar produtos:', error)
      }
    }

    fetchProdutos()
  }, [])

  return (
    <div className='usuarios-page'>
      <div className='usuarios-heading'>
        <div>
          <span className='usuarios-eyebrow'>SENAI · BAHIA</span>
          <h1>Produtos</h1>
          <p>Consulte os produtos em estoque.</p>
        </div>
        <span className='usuarios-count'>
          {produtos.length} {produtos.length === 1 ? 'produto' : 'produtos'}
        </span>
      </div>

      <ul className='usuarios-list'>
        {produtos.map(produto => (
          <li className='usuario-card' key={produto.id}>
            <span className='usuario-avatar' aria-hidden='true'>
              {produto.nome?.charAt(0).toUpperCase()}
            </span>

            <div className='usuario-info'>
              <strong>{produto.nome}</strong>
              <span>Lote {produto.lote} · {produto.quantidade} em estoque</span>
            </div>

            <span className='produto-preco'>
              {Number(produto.precoUnitario).toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
              })}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
