import { Link } from 'react-router'
import AuthForm from '../../components/authForm'

export default function ForgotPasswordPage() {
  return (
    <AuthForm
      title="Reset your password"
    >
      <input name="email" type="email" autoComplete="email" />
    </AuthForm>
  )
}
