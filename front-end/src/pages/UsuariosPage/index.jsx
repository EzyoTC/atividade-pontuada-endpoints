import { useEffect, useState } from 'react'
import api from '../../services/api'
import './styles.css'

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState([])

  useEffect(() => {
    async function fetchUsuarios() {
      try {
        const response = await api.get('/usuarios')
        setUsuarios(response.data)
      } catch (error) {
        console.error('Erro ao buscar usuários:', error)
      }
    }

    fetchUsuarios()
  }, [])

  return (
    <div className='usuarios-page'>
      <div className='usuarios-heading'>
        <div>
          <span className='usuarios-eyebrow'>SENAI · BAHIA</span>
          <h1>Usuários</h1>
          <p>Consulte os usuários cadastrados no sistema.</p>
        </div>
        <span className='usuarios-count'>{usuarios.length} {usuarios.length === 1 ? 'usuário' : 'usuários'}</span>
      </div>
      <ul className='usuarios-list'>
          {usuarios.map(usuario => (
            <li className='usuario-card' key={usuario.id || usuario.email}>
              <span className='usuario-avatar' aria-hidden='true'>
                {usuario.nome?.charAt(0).toUpperCase()}
              </span>
              <div className='usuario-info'>
                <strong>{usuario.nome}</strong>
                <a href={`mailto:${usuario.email}`}>{usuario.email}</a>
              </div>
              <div className='usuario-dados'>
                <span>CPF: {usuario.cpf}</span>
                <span>Endereço: {usuario.endereco}</span>
              </div>
            </li>
          ))}
      </ul>
    </div>
  )
}