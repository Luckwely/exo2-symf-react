import { Link } from 'react-router'
import AuthForm from '../../components/authForm'

export default function RegisterPage() {
  return (
    <AuthForm
      title="Create an account"
    >
      <input type="text" />
    </AuthForm>
  )
}
