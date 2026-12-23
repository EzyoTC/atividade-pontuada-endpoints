import { useState } from 'react'
import api from '../../services/api'
import './styles.css'

export default function CadastrarPage() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setMensagem('')
    setErro('')

    try {
      await api.post('/usuarios', { nome, email, telefone })
      setNome('')
      setEmail('')
      setTelefone('')
      setMensagem('Usuário cadastrado com sucesso.')
    } catch (error) {
      console.error('Erro ao cadastrar usuário:', error)
      setErro('Não foi possível cadastrar. Verifique se o servidor está em execução e tente novamente.')
    }
  }

  return (
    <section className='cadastro-page'>
      <div className='cadastro-heading'>
        <span className='cadastro-eyebrow'>SENAI · BAHIA</span>
        <h1>Cadastrar usuário</h1>
        <p>Preencha os dados abaixo para adicionar um usuário à lista.</p>
      </div>

      <form className='cadastro-form' onSubmit={handleSubmit}>
        <label htmlFor='nome'>Nome completo</label>
        <input
          autoComplete='name'
          id='nome'
          onChange={event => setNome(event.target.value)}
          placeholder='Ex.: Ana Silva'
          required
          value={nome}
        />

        <label htmlFor='email'>E-mail</label>
        <input
          autoComplete='email'
          id='email'
          onChange={event => setEmail(event.target.value)}
          placeholder='nome@exemplo.com'
          required
          type='email'
          value={email}
        />

        <label htmlFor='telefone'>Telefone</label>
        <input
          autoComplete='tel'
          id='telefone'
          onChange={event => setTelefone(event.target.value)}
          placeholder='(71) 99123-4567'
          required
          type='tel'
          value={telefone}
        />

        <button type='submit'>Cadastrar usuário</button>

        {mensagem && <p aria-live='polite' className='cadastro-feedback sucesso'>{mensagem}</p>}
        {erro && <p aria-live='assertive' className='cadastro-feedback erro'>{erro}</p>}
      </form>
    </section>
  )
}