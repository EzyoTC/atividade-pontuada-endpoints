import { useState } from 'react'
import api from '../../services/api'
import './styles.css'

export default function CadastrarPage() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [cpf, setCpf] = useState('')
  const [endereco, setEndereco] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setMensagem('')
    setErro('')

    try {
      await api.post('/usuarios', { nome, email, cpf, endereco })
      setNome('')
      setEmail('')
      setCpf('')
      setEndereco('')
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

        <label htmlFor='cpf'>CPF</label>
        <input
          id='cpf'
          onChange={event => setCpf(event.target.value)}
          placeholder='000.000.000-00'
          required
          value={cpf}
        />

        <label htmlFor='endereco'>Endereço</label>
        <input
          id='endereco'
          onChange={event => setEndereco(event.target.value)}
          placeholder='Ex.: Rua das Flores, 10'
          required
          value={endereco}
        />

        <button type='submit'>Cadastrar usuário</button>

        {mensagem && <p aria-live='polite' className='cadastro-feedback sucesso'>{mensagem}</p>}
        {erro && <p aria-live='assertive' className='cadastro-feedback erro'>{erro}</p>}
      </form>
    </section>
  )
}