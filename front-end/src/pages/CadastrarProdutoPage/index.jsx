import { useState } from 'react'
import api from '../../services/api'
import '../CadastrarPage/styles.css'

export default function CadastrarProdutoPage() {
  const [nome, setNome] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [precoUnitario, setPrecoUnitario] = useState('')
  const [lote, setLote] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setMensagem('')
    setErro('')

    try {
      await api.post('/produtos', {
        nome,
        quantidade: Number(quantidade),
        precoUnitario: Number(precoUnitario),
        lote
      })
      setNome('')
      setQuantidade('')
      setPrecoUnitario('')
      setLote('')
      setMensagem('Produto cadastrado com sucesso.')
    } catch (error) {
      console.error('Erro ao cadastrar produto:', error)
      setErro('Não foi possível cadastrar. Verifique se o servidor está em execução e tente novamente.')
    }
  }

  return (
    <section className='cadastro-page'>
      <div className='cadastro-heading'>
        <span className='cadastro-eyebrow'>SENAI · BAHIA</span>
        <h1>Cadastrar produto</h1>
        <p>Preencha os dados abaixo para adicionar um produto ao estoque.</p>
      </div>

      <form className='cadastro-form' onSubmit={handleSubmit}>
        <label htmlFor='nome'>Nome do produto</label>
        <input
          id='nome'
          onChange={event => setNome(event.target.value)}
          placeholder='Ex.: Azeite de dendê'
          required
          value={nome}
        />

        <label htmlFor='quantidade'>Quantidade</label>
        <input
          id='quantidade'
          min='0'
          onChange={event => setQuantidade(event.target.value)}
          placeholder='40'
          required
          step='1'
          type='number'
          value={quantidade}
        />

        <label htmlFor='precoUnitario'>Preço unitário (R$)</label>
        <input
          id='precoUnitario'
          min='0'
          onChange={event => setPrecoUnitario(event.target.value)}
          placeholder='18,90'
          required
          step='0.01'
          type='number'
          value={precoUnitario}
        />

        <label htmlFor='lote'>Lote</label>
        <input
          id='lote'
          onChange={event => setLote(event.target.value)}
          placeholder='L-0412'
          required
          value={lote}
        />

        <button type='submit'>Cadastrar produto</button>

        {mensagem && <p aria-live='polite' className='cadastro-feedback sucesso'>{mensagem}</p>}
        {erro && <p aria-live='assertive' className='cadastro-feedback erro'>{erro}</p>}
      </form>
    </section>
  )
}
