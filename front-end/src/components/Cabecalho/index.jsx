import { Link, NavLink } from 'react-router-dom'
import './styles.css'

export default function Cabecalho() {
  return (
    <div className='site-header'>
      <header>
        <Link className='site-brand' to='/'>Gestão SENAI</Link>
        <nav>
          <NavLink to='/lista-usuarios'>Usuários</NavLink>
          <NavLink to='/cadastrar'>Cadastrar</NavLink>
          <NavLink to='/lista-produtos'>Produtos</NavLink>
          <NavLink to='/cadastrar-produto'>Cadastrar produto</NavLink>
        </nav>
      </header>
    </div>
  )
}